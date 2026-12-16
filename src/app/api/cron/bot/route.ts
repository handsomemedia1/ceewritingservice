import { NextResponse } from 'next/server';
import Groq from 'groq-sdk';
import crypto from 'crypto';
import { createAdminClient } from '@/utils/supabase/admin';
import { publishDuePosts } from '@/lib/serverPublishPosts';

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const TELEGRAM_CHAT_ID = '@ceewritingservice'; // The channel username

// Vercel Cron sends "Authorization: Bearer <CRON_SECRET>". With no secret set, nothing is allowed.
function isAuthorized(request: Request): boolean {
  const secret = process.env.CRON_SECRET;
  if (!secret) return false;

  const digest = (value: string) => crypto.createHash('sha256').update(value).digest();
  return crypto.timingSafeEqual(
    digest(request.headers.get('authorization') ?? ''),
    digest(`Bearer ${secret}`),
  );
}

export async function GET(request: Request) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const supabase = createAdminClient();
  if (!supabase) {
    console.error('SUPABASE_SERVICE_ROLE_KEY is not configured');
    return NextResponse.json({ error: 'Service unavailable' }, { status: 503 });
  }

  let origin: string | null = null;
  try {
    origin = new URL(request.url).origin;
  } catch {
    origin = null;
  }

  let blogRollout: Awaited<ReturnType<typeof publishDuePosts>> | { error: string };
  try {
    blogRollout = await publishDuePosts(supabase, origin);
  } catch (err) {
    console.error('Blog rollout error:', err);
    blogRollout = { error: err instanceof Error ? err.message : 'unknown error' };
  }

  try {
    // 2. Fetch Writing Jobs from Remotive API (Free, JSON)
    console.log("Fetching writing jobs from Remotive...");
    const res = await fetch('https://remotive.com/api/remote-jobs?category=writing&limit=15');
    const data = await res.json();
    const jobs = data.jobs || [];

    if (jobs.length === 0) {
      return NextResponse.json({ message: 'No jobs found from API.', blogRollout });
    }

    // 3. Find the first UNPOSTED job by checking the database
    let selectedJob = null;
    let jobFingerprint = '';

    for (const job of jobs) {
      const fingerprint = crypto.createHash('md5').update(job.url + job.title).digest('hex');
      
      const { data: existing } = await supabase
        .from('bot_posted_items')
        .select('id')
        .eq('fingerprint', fingerprint)
        .single();

      if (!existing) {
        selectedJob = job;
        jobFingerprint = fingerprint;
        break;
      }
    }

    if (!selectedJob) {
      return NextResponse.json({ message: 'No new jobs to post at this time. All recent jobs are already processed.', blogRollout });
    }

    console.log(`Selected new job: ${selectedJob.title} at ${selectedJob.company_name}`);

    // 4. Use Groq AI (Llama 3) to summarize and format the Telegram Message
    const prompt = `
      You are an expert social media manager for "Cee Writing Services".
      Write a highly engaging, super short Telegram channel post (max 4-5 lines) about this remote writing job.
      Use emojis. 
      Format exactly like this:
      
      🚨 **New Remote Writing Job!**
      [Job Title] at [Company Name]
      💰 [Salary if provided, or "Competitive"] | 🌍 [Location/Remote]
      
      Brief 1-sentence summary of the role.
      
      Link to apply: [Job URL]
      
      ---
      P.S. Need a killer CV, Cover Letter, or Portfolio to land this? Contact us at @ceewritingservice to get it done professionally!
      
      Here is the job data:
      Title: ${selectedJob.title}
      Company: ${selectedJob.company_name}
      Location: ${selectedJob.candidate_required_location}
      Salary: ${selectedJob.salary || 'Competitive'}
      URL: ${selectedJob.url}
      Description: ${selectedJob.description.substring(0, 800)}...
    `;

    const chatCompletion = await groq.chat.completions.create({
      messages: [{ role: 'user', content: prompt }],
      model: 'llama-3.1-8b-instant',
      temperature: 0.7,
      max_tokens: 300,
    });

    let messageText = chatCompletion.choices[0]?.message?.content?.trim();
    if (!messageText) throw new Error("Groq returned an empty response.");

    // Replace the literal "[Job URL]" string if the AI hallucinated it instead of injecting the real URL
    if (messageText.includes('[Job URL]')) {
       messageText = messageText.replace('[Job URL]', selectedJob.url);
    }

    // 5. Blast to Telegram
    const tgRes = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: messageText,
        parse_mode: 'Markdown',
        disable_web_page_preview: true
      })
    });

    const tgData = await tgRes.json();
    if (!tgData.ok) {
      throw new Error(`Telegram Error: ${tgData.description}`);
    }

    // 6. Record the job as posted to prevent duplicate spam tomorrow
    await supabase.from('bot_posted_items').insert([{
      source: 'remotive_writing',
      title: selectedJob.title,
      url: selectedJob.url,
      fingerprint: jobFingerprint
    }]);

    return NextResponse.json({ 
      success: true, 
      message: 'Successfully posted new job to Telegram!',
      job: selectedJob.title,
      blogRollout,
    });

  } catch (error) {
    console.error('Bot Error:', error);
    return NextResponse.json({ error: 'Failed to execute bot cron', blogRollout }, { status: 500 });
  }
}
