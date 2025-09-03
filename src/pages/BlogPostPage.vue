<template>
  <q-page class="page-section">
    <div v-if="hasPost">
      <TitleSection class="title-section" :title="post.title" hideContent="true" />
    </div>

    <section class="post">
      <q-btn
        color="primary"
        icon="arrow_back"
        :label="$t('blogPage.backButton')"
        :to="getLocalizedPath('/blog')"
        class="back-button q-mb-lg"
        flat
        no-caps
      />

      <transition appear enter-active-class="animated fadeIn" leave-active-class="animated fadeOut">
        <div v-if="hasPost" class="post-container">
          <div class="post-header">
            <div class="post-meta">
              <q-chip
                v-if="post.category && post.categoryLink"
                color="primary"
                text-color="white"
                class="category-chip"
                :to="post.categoryLink"
                clickable
              >
                {{ post.category }}
              </q-chip>

              <div class="post-info" v-if="formattedDate || readingTime">
                <span v-if="formattedDate" class="post-date">
                  <q-icon name="event" size="sm" class="q-mr-xs" />
                  {{ formattedDate }}
                </span>
                <span v-if="readingTime" class="reading-time">
                  <q-icon name="schedule" size="sm" class="q-mr-xs" />
                  {{ readingTime }} {{ $t('blogPage.readingTime') }}
                </span>
              </div>
            </div>
            <h2 class="post-title">{{ post.title }}</h2>
          </div>

          <div class="post-content">
            <div class="post-summary" v-if="post.description" v-html="post.description"></div>

            <div class="fancy-divider" v-if="post.description && post.content">
              <div class="divider-line"></div>
              <div class="divider-dot"></div>
              <div class="divider-line"></div>
            </div>

            <div class="post-body" v-if="post.content" v-html="post.content"></div>

            <div v-if="post.tags && post.tags.length > 0" class="post-tags">
              <div class="tags-label">{{ $t('blogPage.relatedTopics') }}</div>
              <div class="tags-list">
                <q-chip
                  v-for="tag in post.tags"
                  :key="tag"
                  outline
                  color="primary"
                  size="sm"
                  class="tag-chip"
                >
                  {{ tag }}
                </q-chip>
              </div>
            </div>

            <div v-if="post.author" class="post-author">
              <div class="author-info">
                <q-icon name="person" size="sm" class="q-mr-xs" />
                <span class="author-name">{{ post.author }}</span>
              </div>
            </div>
          </div>
        </div>
      </transition>

      <div v-if="loading" class="loading-container">
        <q-spinner-dots color="primary" size="3em" class="loading-spinner" />
        <p class="loading-text">{{ $t('blogPage.loadingArticle') }}</p>
      </div>

      <div v-if="errorLoading && !loading" class="error-container text-center q-pa-xl">
        <q-icon name="error_outline" color="negative" size="xl" />
        <p class="text-h6 q-mt-md">{{ $t('blogPage.articleNotFound', 'Article Not Found') }}</p>
        <p>
          {{
            $t(
              'blogPage.articleNotFoundDesc',
              'The article you are looking for might not exist or has been moved.',
            )
          }}
        </p>
        <q-btn
          color="primary"
          :label="$t('blogPage.backToBlog', 'Back to Blog')"
          :to="getLocalizedPath('/blog')"
          class="q-mt-md"
          outline
        />
      </div>
    </section>
  </q-page>
</template>

<script setup>
import { watch } from 'vue'
import { useRoute } from 'vue-router'
import { getLocalizedPath } from 'src/utils/navigationUtils'
import { useMeta } from 'quasar'
import { locale as globalLocale } from 'src/store/locale'
import TitleSection from 'src/components/sections/TitleSection.vue'
import { useBlogPost } from 'src/composables/useBlogPost'

const route = useRoute()
const {
  post,
  loading,
  errorLoading,
  hasPost,
  plainTextDescription,
  formattedDate,
  readingTime,
  fetchPost,
  clearPost,
  metaTags,
} = useBlogPost()

// Replace your existing useMeta() call with this enhanced version

useMeta(() => {
  if (loading.value) {
    return {
      title: 'Loading Blog Post... | Ecomon',
      meta: {
        description: { name: 'description', content: 'Loading blog post content...' },
        robots: { name: 'robots', content: 'noindex, nofollow' },
      },
    }
  }

  if (errorLoading.value) {
    return {
      title: 'Blog Post Not Found | Ecomon',
      meta: {
        description: {
          name: 'description',
          content: 'Sorry, the blog post you are looking for could not be found.',
        },
        robots: { name: 'robots', content: 'noindex, nofollow' },
      },
    }
  }

  if (!hasPost.value || !post.value) {
    return {
      title: 'Blog Post | Ecomon',
    }
  }

  const currentLocale = globalLocale.value
  const localePostfix = currentLocale === 'de-DE' ? '' : '/en'
  const canonicalUrl = `https://easy4pro.at${post.value.link}${localePostfix}`
  const ogImage = post.value.featuredImage || 'https://easy4pro.at/images/default-blog-image.jpg'

  return {
    title: `${post.value.title} | Ecomon`,
    meta: {
      description: { name: 'description', content: plainTextDescription.value },
      keywords: {
        name: 'keywords',
        content: post.value.keywords?.join(', ') || post.value.category || 'blog, article',
      },
      author: { name: 'author', content: post.value.author || 'Ecomon' },

      // Open Graph
      ogTitle: { property: 'og:title', content: post.value.title },
      ogDescription: { property: 'og:description', content: plainTextDescription.value },
      ogType: { property: 'og:type', content: 'article' },
      ogUrl: { property: 'og:url', content: canonicalUrl },
      ogImage: { property: 'og:image', content: ogImage },
      ogImageAlt: { property: 'og:image:alt', content: post.value.title },
      ogSiteName: { property: 'og:site_name', content: 'Ecomon' },
      ogLocale: { property: 'og:locale', content: currentLocale === 'de-DE' ? 'de_DE' : 'en_US' },

      // Twitter
      twitterCard: { name: 'twitter:card', content: 'summary_large_image' },
      twitterTitle: { name: 'twitter:title', content: post.value.title },
      twitterDescription: { name: 'twitter:description', content: plainTextDescription.value },
      twitterImage: { name: 'twitter:image', content: ogImage },
      twitterImageAlt: { name: 'twitter:image:alt', content: post.value.title },

      // Article specific
      articlePublishedTime: { property: 'article:published_time', content: post.value.createdAt },
      articleModifiedTime: {
        property: 'article:modified_time',
        content: post.value.updatedAt || post.value.createdAt,
      },
      articleSection: { property: 'article:section', content: post.value.category },
      articleAuthor: { property: 'article:author', content: post.value.author || 'Ecomon' },

      // Article tags
      ...(post.value.keywords &&
        post.value.keywords.reduce((acc, tag, index) => {
          acc[`articleTag${index}`] = { property: 'article:tag', content: tag }
          return acc
        }, {})),

      robots: { name: 'robots', content: 'index, follow' },

      // Schema.org JSON-LD
      jsonLd: {
        script: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: post.value.title,
          description: plainTextDescription.value,
          image: ogImage,
          datePublished: post.value.createdAt,
          dateModified: post.value.updatedAt || post.value.createdAt,
          author: {
            '@type': 'Organization',
            name: post.value.author || 'Ecomon',
            url: 'https://easy4pro.at',
          },
          publisher: {
            '@type': 'Organization',
            name: 'Ecomon',
            url: 'https://easy4pro.at',
            logo: {
              '@type': 'ImageObject',
              url: 'https://easy4pro.at/logo.png',
            },
          },
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': canonicalUrl,
          },
          articleSection: post.value.category,
          keywords: post.value.keywords?.join(', ') || post.value.category,
          url: canonicalUrl,
        }),
        type: 'application/ld+json',
      },
    },
    link: {
      canonical: { rel: 'canonical', href: canonicalUrl },
      // Alternate language versions
      ...(currentLocale === 'de-DE'
        ? {
            alternate: {
              rel: 'alternate',
              hreflang: 'en',
              href: `https://easy4pro.at${post.value.link}/en`,
            },
          }
        : {
            alternate: {
              rel: 'alternate',
              hreflang: 'de',
              href: `https://easy4pro.at${post.value.link}`,
            },
          }),
    },
  }
})

watch(
  [() => route.params.slug, globalLocale],
  ([newSlug, newLocale]) => {
    console.log(`[BlogPost] Route changed - slug: '${newSlug}', locale: '${newLocale}'`)

    if (newSlug && newLocale) {
      fetchPost(newSlug, newLocale)
    } else {
      clearPost()
    }
  },
  { immediate: true },
)
</script>

<style scoped>
.page-section {
  padding-bottom: 2rem;
}

.post {
  margin: 0 auto;
  width: 95%;
  max-width: 1000px;
}

p {
  text-align: justify;
}

.back-button {
  animation: slideInLeft 0.5s ease-out;
  border-radius: 20px;
  font-weight: 500;
  overflow: hidden;
  padding: 8px 16px;
  position: relative;
  transition: transform 0.3s ease;
}

.back-button:hover {
  background: rgb(0 123 255 / 10%);
  transform: translateX(-5px);
}

.post-container {
  animation: fadeIn 0.8s ease-out;
  margin: 0 auto;
  max-width: 800px;
}

.post-header {
  margin-bottom: 30px;
}

.post-meta {
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
  margin-bottom: 20px;
}

.post-info {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
  align-items: center;
}

.post-date,
.reading-time {
  color: #666;
  font-size: 14px;
  display: flex;
  align-items: center;
}

.category-chip {
  font-weight: 500;
  transition: transform 0.3s ease;
}

.category-chip:hover {
  transform: scale(1.05);
}

.post-title {
  color: #1a1a1a;
  font-size: 36px;
  font-weight: 800;
  line-height: 1.3;
  margin: 0;
  position: relative;
}

.post-title::after {
  background: #007bff;
  border-radius: 2px;
  bottom: -12px;
  content: '';
  height: 4px;
  left: 0;
  position: absolute;
  width: 80px;
}

.post-summary {
  background: rgb(0 123 255 / 5%);
  text-align: justify;
  border-left: 4px solid #007bff;
  border-radius: 12px;
  color: #000000;
  font-size: 16px;
  line-height: 1.6;
  margin-bottom: 30px;
  padding: 20px;
}

/* Deep selectors for v-html content in post-summary */
.post-summary :deep(p),
.post-summary :deep(div),
.post-summary :deep(span),
.post-summary :deep(li),
.post-summary :deep(h1),
.post-summary :deep(h2),
.post-summary :deep(h3),
.post-summary :deep(h4),
.post-summary :deep(h5),
.post-summary :deep(h6),
.post-summary :deep(blockquote),
.post-summary :deep(strong),
.post-summary :deep(b),
.post-summary :deep(em),
.post-summary :deep(i) {
  color: #000000 !important;
  font-size: 16px !important;
  line-height: 1.6;
}

.post-summary :deep(ul),
.post-summary :deep(ol) {
  margin: 0;
  padding-left: 20px;
}

.post-summary :deep(ul li),
.post-summary :deep(ol li) {
  text-align: justify;
}

.fancy-divider {
  align-items: center;
  display: flex;
  margin: 30px 0;
}

.divider-line {
  background: #dee2e6;
  flex: 1;
  height: 1px;
}

.divider-dot {
  background: #007bff;
  border-radius: 50%;
  height: 8px;
  margin: 0 10px;
  width: 8px;
}

.post-body {
  color: #000000;
  font-size: 16px;
  line-height: 1.8;
}

/* Deep selectors for v-html content in post-body */
.post-body :deep(p),
.post-body :deep(div),
.post-body :deep(span),
.post-body :deep(li),
.post-body :deep(blockquote),
.post-body :deep(strong),
.post-body :deep(b),
.post-body :deep(em),
.post-body :deep(i) {
  color: #000000 !important;
  font-size: 16px !important;
  line-height: 1.8;
}

.post-body :deep(h1) {
  color: #000000 !important;
  font-size: 28px !important;
  line-height: 1.3;
  font-weight: 700;
  margin: 24px 0 16px 0;
}

.post-body :deep(h2) {
  color: #000000 !important;
  font-size: 24px !important;
  line-height: 1.3;
  font-weight: 600;
  margin: 20px 0 12px 0;
}

.post-body :deep(h3) {
  color: #000000 !important;
  font-size: 20px !important;
  line-height: 1.3;
  font-weight: 600;
  margin: 16px 0 8px 0;
}

.post-body :deep(h4),
.post-body :deep(h5),
.post-body :deep(h6) {
  color: #000000 !important;
  font-size: 16px !important;
  line-height: 1.4;
  font-weight: 600;
  margin: 12px 0 8px 0;
}

.post-body :deep(ul),
.post-body :deep(ol) {
  margin: 16px 0;
  padding-left: 24px;
}

.post-body :deep(ul li),
.post-body :deep(ol li) {
  text-align: justify;
}

.post-body :deep(blockquote) {
  border-left: 4px solid #007bff;
  margin: 20px 0;
  padding: 16px 20px;
  background: rgb(0 123 255 / 5%);
  font-size: 16px !important;
  font-style: italic;
}

.post-body :deep(code) {
  background: #f1f3f4;
  padding: 2px 4px;
  border-radius: 4px;
  font-size: 14px !important;
  font-family: 'Courier New', monospace;
}

.post-body :deep(pre) {
  background: #f1f3f4;
  padding: 16px;
  border-radius: 8px;
  overflow-x: auto;
  margin: 16px 0;
}

.post-body :deep(pre code) {
  background: none;
  padding: 0;
  font-size: 14px !important;
}

.post-body :deep(a) {
  color: #007bff;
  text-decoration: underline;
}

.post-body :deep(a:hover) {
  color: #0056b3;
}

.post-tags {
  align-items: flex-start;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin: 30px 0;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 12px;
}

.tags-label {
  color: #555;
  font-weight: 600;
  margin-right: 10px;
  min-width: max-content;
}

.tags-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  flex: 1;
}

.tag-chip {
  transition: transform 0.3s ease;
}

.tag-chip:hover {
  transform: scale(1.05);
}

.post-author {
  margin-top: 30px;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 12px;
  border-left: 4px solid #007bff;
}

.author-info {
  display: flex;
  align-items: center;
  color: #555;
  font-weight: 500;
}

.author-name {
  font-size: 16px;
}

.loading-container,
.error-container {
  align-items: center;
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-height: 300px;
}

.loading-text {
  color: #666;
  font-size: 18px;
  margin-top: 16px;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slideInLeft {
  from {
    opacity: 0;
    transform: translateX(-30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@media (width <= 768px) {
  .title-section {
    display: none;
  }

  .post-title {
    font-size: 28px;
  }

  .post-summary {
    color: #000000;
    font-size: 16px;
  }

  .post-summary :deep(p),
  .post-summary :deep(div),
  .post-summary :deep(span),
  .post-summary :deep(li),
  .post-summary :deep(h1),
  .post-summary :deep(h2),
  .post-summary :deep(h3),
  .post-summary :deep(h4),
  .post-summary :deep(h5),
  .post-summary :deep(h6),
  .post-summary :deep(blockquote),
  .post-summary :deep(strong),
  .post-summary :deep(b),
  .post-summary :deep(em),
  .post-summary :deep(i) {
    color: #000000 !important;
    font-size: 16px !important;
  }

  .post-summary :deep(ul li),
  .post-summary :deep(ol li) {
    text-align: justify;
  }

  .post-body {
    color: #000000;
    font-size: 16px;
  }

  .post-body :deep(p),
  .post-body :deep(div),
  .post-body :deep(enlargespan),
  .post-body :deep(li),
  .post-body :deep(h1),
  .post-body :deep(h2),
  .post-body :deep(h3),
  .post-body :deep(h4),
  .post-body :deep(h5),
  .post-body :deep(h6),
  .post-body :deep(blockquote),
  .post-body :deep(strong),
  .post-body :deep(b),
  .post-body :deep(em),
  .post-body :deep(i) {
    color: #000000 !important;
    font-size: 16px !important;
  }

  .post-body :deep(ul li),
  .post-body :deep(ol li) {
    text-align: justify;
  }

  .post-meta {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }

  .post-info {
    gap: 10px;
  }

  .tags-label {
    width: 100%;
    margin-bottom: 5px;
  }
}
</style>
