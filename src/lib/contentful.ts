// src/lib/contentful.ts
import { createClient } from 'contentful';
import { marked } from 'marked';

interface Links {
  caseStudy?: string;
  demo?: string;
  code?: string;
  docs?: string;
}

const client = createClient({
  space: import.meta.env.CONTENTFUL_SPACE_ID!,
  accessToken: import.meta.env.CONTENTFUL_ACCESS_TOKEN!,
  environment: 'master'
});

export async function getProjects() {
  const response = await client.getEntries<any>({
    content_type: 'projects'
  });
  
  return response.items.map(item => ({
    slug: (item.fields.slug as string),
    data: {
      title: item.fields.title as string,
      excerpt: item.fields.excerpt as string,
      type: item.fields.type as string,
      featured: (item.fields.featured as boolean) || false,
      tech: (item.fields.tech as string[]) || [],
      links: (item.fields.links as Links) || {}
    }
  }));
}

export async function getProjectBySlug(slug: string) {
  const response = await client.getEntries<any>({
    content_type: 'projects',
    'fields.slug': slug
  });
  
  const item = response.items[0];
  if (!item) return null;
  
  // Parse Markdown to HTML
  const bodyHtml = marked(item.fields.body as string || '');
  
  return {
    slug: item.fields.slug as string,
    data: {
      title: item.fields.title as string,
      excerpt: item.fields.excerpt as string,
      type: item.fields.type as string,
      featured: (item.fields.featured as boolean) || false,
      tech: (item.fields.tech as string[]) || [],
      links: (item.fields.links as Links) || {},
      body: bodyHtml 
    }
  };
}


export async function getCaseStudies() {
  const response = await client.getEntries<any>({
    content_type: 'caseStudies'
  });
  
  return response.items.map(item => ({
    slug: (item.fields.slug as string),
    data: {
      title: item.fields.title as string,
      date: new Date(item.fields.date as string),
      excerpt: item.fields.excerpt as string,
      tech: (item.fields.tech as string[]) || [],
      featured: (item.fields.featured as boolean) || false,
      links: (item.fields.links as Links) || {}  
    }
  }));
}

export async function getCaseStudyBySlug(slug: string) {
  const response = await client.getEntries<any>({
    content_type: 'caseStudies',
    'fields.slug': slug
  });
  
  const item = response.items[0];
  if (!item) return null;
  
  const bodyHtml = marked(item.fields.body as string || '');
  
  return {
    slug: item.fields.slug as string,
    data: {
      title: item.fields.title as string,
      date: new Date(item.fields.date as string),
      excerpt: item.fields.excerpt as string,
      tech: (item.fields.tech as string[]) || [],
      featured: (item.fields.featured as boolean) || false,
      links: (item.fields.links as Links) || {},  
      body: bodyHtml
    }
  };
}
