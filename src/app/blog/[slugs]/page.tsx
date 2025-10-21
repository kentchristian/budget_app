export default function BlogPost({ params }: { params: { slugs: string } }) {
  return <h1>Post: {params.slugs}</h1>;
}

