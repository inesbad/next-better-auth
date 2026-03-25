
import { db } from '@/lib/db/db';
import { posts } from '@/lib/db/schema';
import { headers } from 'next/headers';
import { auth } from '@/auth';
import { redirect, RedirectType } from 'next/navigation'
import { signout } from './signup/authAction';



export default async function Page() {
  
  const postResult = await db
    .select({
      id: posts.id,
      name: posts.name,
      description: posts.description
    })
    .from(posts);
  const session = await auth.api.getSession({headers: await headers()});
  if (!session?.user) {
  redirect('/signup', RedirectType.replace)
  return <div>Not connected</div>;
  }

  return (
    <>
    <div>
      <h1>Posts</h1>
      {postResult.map((post) => (
        <div key={post.id}>
          <h2>{post.name}</h2>
          <p>{post.description}</p>
        </div>
      ))}
      </div>
      <div>
        <pre>{session ? JSON.stringify(session.user, null, 2) : "Not connected"}</pre>
        <button onClick={signout}  className="border border-white text-gray-800 px-5 py-2 rounded-lg hover:bg-gray-800 hover:text-white transition"> Sign out </button>
    </div>
      </>
  );
}