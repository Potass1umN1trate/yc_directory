import { defineQuery } from "next-sanity";

export const STARTUPS_QUERY = 
    defineQuery(`*[_type == "startup" && defined(slug.current) && !defined($search) || title match $search || category match $search || author->name match $search] | order(_createdAt desc) {
  _id, 
  views, 
  image,
  author -> {
    _id, image, name, bio
  }, 
  _createdAt, 
  slug, 
  description,
  category,
  title
}`)

export const STARTUP_BY_ID_QUERY = 
    defineQuery(`*[_type == "startup" && _id == $id][0]{
  _id, 
  views, 
  image,
  author -> {
    _id, image, username, name, bio
  }, 
  _createdAt, 
  slug, 
  description,
  category,
  title,
  pitch
}`)

export const STARTUPS_VIEWS_QUERY =
    defineQuery(`*[_type == "startup" && _id == $id][0]{
  _id,
  views
}`)