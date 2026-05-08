const posts = [
  {
    id: 1,
    category: 'Marketing',
    date: 'April 12, 2024',
    title: 'Caring in the new marketing landscape',
    excerpt:
      'How empathy and genuine connection are transforming the way brands build loyal communities in a noisy digital world.',
    readTime: '5 min read',
    image: null,
    color: 'from-green-100 to-green-200',
    accent: '#4CAF50',
  },
  {
    id: 2,
    category: 'Growth',
    date: 'March 28, 2024',
    title: 'Pellentesque suscipit fringilla libero eu',
    excerpt:
      'Integer efficitur nisl sit amet lorem vulputate, vel commodo justo lacinia. Cras tincidunt augue nec nisl facilisis.',
    readTime: '4 min read',
    image: null,
    color: 'from-blue-100 to-blue-200',
    accent: '#3B82F6',
  },
  {
    id: 3,
    category: 'Community',
    date: 'March 15, 2024',
    title: 'Building thriving online communities from scratch',
    excerpt:
      'Learn the proven strategies that community leaders use to launch and grow engaged membership communities in any niche.',
    readTime: '7 min read',
    image: null,
    color: 'from-purple-100 to-purple-200',
    accent: '#8B5CF6',
  },
]

const BlogCard = ({ post }) => (
  <article className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-200 group">
    {/* Image placeholder with gradient */}
    <div className={`h-48 bg-gradient-to-br ${post.color} flex items-center justify-center`}>
      <svg
        className="w-16 h-16 opacity-30"
        style={{ color: post.accent }}
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M19 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2zm-7 3a4 4 0 110 8 4 4 0 010-8zm0 10c-3.33 0-10 1.67-10 5v1h20v-1c0-3.33-6.67-5-10-5z" />
      </svg>
    </div>

    {/* Content */}
    <div className="p-6">
      <div className="flex items-center gap-3 mb-3">
        <span
          className="text-xs font-semibold px-2.5 py-1 rounded-full"
          style={{ backgroundColor: `${post.accent}15`, color: post.accent }}
        >
          {post.category}
        </span>
        <span className="text-xs text-gray-400">{post.date}</span>
      </div>

      <h3 className="text-lg font-bold text-gray-900 mb-2 leading-snug group-hover:text-primary transition-colors">
        {post.title}
      </h3>
      <p className="text-sm text-gray-500 leading-relaxed mb-5 line-clamp-2">{post.excerpt}</p>

      <div className="flex items-center justify-between">
        <span className="text-xs text-gray-400">{post.readTime}</span>
        <a
          href="#"
          className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:gap-2 transition-all"
        >
          Read more
          <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
          </svg>
        </a>
      </div>
    </div>
  </article>
)

export default function Blog() {
  return (
    <section id="blog" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <div className="inline-block w-12 h-1 bg-primary rounded-full mb-5" />
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-snug">
              Caring is the new marketing
            </h2>
            <p className="text-gray-500 mt-3 max-w-lg text-base leading-relaxed">
              The Nexcent blog — stories, tips, and strategies to help you build a thriving community.
            </p>
          </div>
          <a
            href="#"
            className="flex-shrink-0 inline-flex items-center gap-1.5 text-sm font-semibold text-primary border border-primary rounded-lg px-5 py-2.5 hover:bg-primary hover:text-white transition-all"
          >
            View all posts
            <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
            </svg>
          </a>
        </div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </section>
  )
}
