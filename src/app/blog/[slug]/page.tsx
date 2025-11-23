import { POSTS } from "@/components/constents"
import PageClient from "./page-client"

type PageProps = {
  params: { slug: string }
}

export default function Page({ params }: PageProps) {
  const post = POSTS.find((item) => item.slug === params.slug)

  if (!post) {
    return <div>Post not found</div>
  }

  return <PageClient post={post} />
}

export function generateStaticParams() {
  return POSTS.map((post) => ({
    slug: post.slug,
  }))
}

// fully static, no runtime
export const revalidate = false
