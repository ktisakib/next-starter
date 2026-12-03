
const getPost = async (id: string) => {
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
    return res.json()
}

const Page = async (props: PageProps<"/posts/[id]">) => {

    const { id } = await props.params
    const post = await getPost(id)
console.log(post)
  return (
      <div>
          <h1>{ post.title }</h1>
          { post.body }
          My post id: { id } </div>
  )
}

export default Page
