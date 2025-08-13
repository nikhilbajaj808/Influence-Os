import { useState } from 'react'

export default function Features() {
  const [posts, setPosts] = useState([])
  const [animatedIndexes, setAnimatedIndexes] = useState([])
  const [highlightMain, setHighlightMain] = useState(false) // Glow for generator

  async function generate() {
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: "Generate 3 short social media post ideas about AI technology",
          type: "posts"
        })
      });
      const data = await res.json();
      if (data.posts && data.posts.length > 0) {
        setPosts(data.posts);

        // Trigger glow for posts + main generator card
        setAnimatedIndexes(data.posts.map((_, i) => i));
        setHighlightMain(true);

        setTimeout(() => {
          setAnimatedIndexes([]);
          setHighlightMain(false);
        }, 2000);
      } else {
        alert("No posts generated");
      }
    } catch (e) {
      alert('Error generating content');
    }
  }

  function splitPostText(text) {
    const match = text.match(/^(.*?)(\s#[\w#\s]+)?$/);
    return {
      main: match?.[1] || text,
      hashtags: match?.[2] || ''
    };
  }

  return (
    <section className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Post Generator */}
      <div className={`card p-6 rounded-2xl ${highlightMain ? "glow-card" : ""}`}>
        <h3 className="text-xl font-semibold mb-3">Profile → Topics → Posts</h3>
        <p className="text-slate-300 mb-4">
          Quickly generate post ideas and full drafts tailored to your profile.
        </p>
        <button onClick={generate} className="btn">Generate Sample Posts</button>

        <div className="mt-6 space-y-4">
          {posts.map((p, i) => {
            const { main, hashtags } = splitPostText(p.text);
            return (
              <div
                key={i}
                className={`p-4 rounded-lg border border-white/6 relative overflow-hidden 
                  ${animatedIndexes.includes(i) ? "glow-card" : ""}`}
              >
                <div className="text-lg mb-1">📝</div>
                <div className="text-sm text-slate-300 mb-2 underline-animate">{p.topic}</div>
                <div className="font-medium">{main}</div>
                {hashtags && <div className="text-sky-400 mt-1">{hashtags}</div>}
              </div>
            );
          })}
        </div>
      </div>

      {/* Scheduler */}
      <ScheduleDemo posts={posts} />
    </section>
  )
}

function ScheduleDemo({ posts }) {
  const [queue, setQueue] = useState([])
  const [highlightSchedule, setHighlightSchedule] = useState(false) // Glow for scheduler

  function splitPostText(text) {
    const match = text.match(/^(.*?)(\s#[\w#\s]+)?$/);
    return {
      main: match?.[1] || text,
      hashtags: match?.[2] || ''
    };
  }

  function scheduleDemo() {
    if (posts.length === 0) {
      alert("Please generate posts first!");
      return;
    }

    const now = new Date();
    const newQueue = posts.map((p, index) => {
      const scheduledTime = new Date(now.getTime() + index * 3 * 60 * 60 * 1000);
      const formattedTime = scheduledTime.toLocaleString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });

      return {
        when: formattedTime,
        titleBlock: (
          <>
            <div className="text-lg mb-1">📝</div>
            <div className="font-semibold">{p.topic || "Post Idea"}</div>
          </>
        ),
        text: p.text
      };
    });

    setQueue(newQueue);

    // Trigger scheduler glow
    setHighlightSchedule(true);
    setTimeout(() => setHighlightSchedule(false), 2000);
  }

  return (
    <div className={`card p-6 rounded-2xl flex flex-col justify-between ${highlightSchedule ? "glow-card" : ""}`}>
      <div>
        <h3 className="text-xl font-semibold mb-3">Scheduler</h3>
        <p className="text-slate-300 mb-4">
          Schedule generated posts with real date & time (3-hour gaps).
        </p>
        <button onClick={scheduleDemo} className="btn">Schedule Posts</button>
        <ul className="mt-4 space-y-3 text-slate-300">
          {queue.map((q, i) => {
            const { main, hashtags } = splitPostText(q.text);
            return (
              <li key={i} className="text-sm border border-white/10 rounded-lg p-3">
                {q.titleBlock}
                <div className="text-xs text-slate-400">{q.when}</div>
                <div className="mt-1">{main}</div>
                {hashtags && <div className="text-sky-400">{hashtags}</div>}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  )
}
