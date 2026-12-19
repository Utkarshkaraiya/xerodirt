'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { blogPosts, getAllTags, formatBlogDate } from '@/data/blogs';

export default function BlogPage() {
  const [activeTag, setActiveTag] = useState('All');
  const tags = getAllTags();

  const filteredPosts =
    activeTag === 'All'
      ? blogPosts
      : blogPosts.filter((post) => post.tags.includes(activeTag));

  return (
    <div className="flex flex-col bg-[#F8F7F1] text-[#202520]">
      {/* Hero */}
      <section className="border-b border-[#202520]/10 bg-[#F8F7F1] py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-[#DCE9DD] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#174C38]">
            Our Blog
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#202520] sm:text-4xl lg:text-5xl">
            Smart Cleaning Tips for Modern Indian Homes
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-[#777D77] sm:text-lg">
            Expert advice from Pune &amp; Bangalore&apos;s trusted cleaning
            professionals.
          </p>

          {/* Tag Filters */}
          <div
            className="mt-8 flex flex-wrap justify-center gap-2"
            id="blog-tag-filters"
          >
            {tags.map((tag) => {
              const active = activeTag === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setActiveTag(tag)}
                  id={`blog-filter-${tag.toLowerCase()}`}
                  className={`cursor-pointer rounded-full px-5 py-2 text-sm font-semibold transition-all ${
                    active
                      ? 'bg-[#174C38] text-white shadow-sm'
                      : 'bg-white text-[#202520] ring-1 ring-[#202520]/10 hover:bg-[#DCE9DD]/50'
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="bg-white py-16 sm:py-20" id="blog-listing">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {filteredPosts.length === 0 ? (
            <div className="mx-auto max-w-md rounded-3xl bg-[#F8F7F1] p-10 text-center ring-1 ring-[#202520]/8">
              <h3 className="text-xl font-bold text-[#202520]">No posts found</h3>
              <p className="mt-2 text-sm text-[#777D77]">
                No articles match this filter yet. Check back soon!
              </p>
            </div>
          ) : (
            <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {filteredPosts.map((post) => (
                <Link
                  href={`/blog/${post.slug}`}
                  key={post.slug}
                  id={`blog-card-${post.slug}`}
                  className="group flex flex-col overflow-hidden rounded-3xl bg-[#F8F7F1] ring-1 ring-[#202520]/8 transition-all duration-200 hover:-translate-y-1 hover:bg-white hover:shadow-lg"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#DCE9DD]">
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute left-3.5 top-3.5 flex flex-wrap gap-1.5">
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-[#174C38]/90 px-3 py-1 text-[11px] font-semibold text-[#C7E86B] backdrop-blur-xs"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-2 text-xs font-medium text-[#777D77]">
                      <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
                      <span>&bull;</span>
                      <span>{post.readingTime} min read</span>
                    </div>

                    <h2 className="mt-2.5 text-lg font-bold leading-snug text-[#202520] group-hover:text-[#174C38]">
                      {post.title}
                    </h2>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[#777D77]">
                      {post.excerpt}
                    </p>

                    <div className="mt-5 flex items-center justify-between border-t border-[#202520]/8 pt-4">
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#DCE9DD] text-xs font-bold text-[#174C38]">
                          {post.author.avatarInitial}
                        </div>
                        <span className="text-xs font-semibold text-[#202520]">
                          {post.author.name}
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#174C38]">
                        Read
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-[#174C38] py-16 text-white sm:py-20" id="blog-cta">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Need Professional Cleaning?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-[#DCE9DD]">
            Put these tips into practice — or let our trained crew handle it for
            you.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/pune#booking"
              className="inline-flex items-center gap-2 rounded-full bg-[#C7E86B] px-7 py-3.5 text-sm font-bold text-[#174C38] transition-transform hover:scale-[1.02]"
            >
              Book Now
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="https://wa.me/917558597336?text=Hi%20Xerodirt!%20I%20read%20your%20blog%20and%20would%20like%20to%20know%20more."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white hover:bg-white/20"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
