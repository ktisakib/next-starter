import Link from "next/link";


const getPosts = async () => {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts')
    const data = await res.json()
    return data
}

const PostsLayout = async (props:LayoutProps<"/posts">) => {

    const posts = await getPosts()
  return (
      <div className="flex w-full ">
          <aside className="w-sm px-4 py-2">
            <ul className="py-2">
                  { posts.map((post: any) => (
                      <li key={ post.id }>
                        <Link className="decoration-1  hover:underline" href={`/posts/${post.id}`}>
                          { post.title }</Link>
                      </li>)) }
            </ul>
          </aside>
          <div>
              { props.children}
        </div>
    </div>
  )
}

export default PostsLayout
