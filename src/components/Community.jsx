import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  CContainer,
  CRow,
  CCol,
  CCard,
  CCardHeader,
  CCardBody,
  CForm,
  CFormInput,
  CButton,
} from '@coreui/react'

// Sample data—replace with API fetch as needed
const samplePosts = [
  { id: 1, title: 'Welcome to the Community!', author: 'Admin', excerpt: 'Introduce yourself and connect with other members.' },
  { id: 2, title: 'Project Showcase', author: 'Alice', excerpt: 'Share your latest coding projects and get feedback.' },
  { id: 3, title: 'Help & Support', author: 'Bob', excerpt: 'Ask questions, troubleshoot issues, and help your fellow developers.' },
]

const CommunityPage = () => {
  const [posts, setPosts] = useState([])
  const [search, setSearch] = useState('')

  useEffect(() => {
    // TODO: Replace with real API call
    setPosts(samplePosts)
  }, [])

  // Filter posts by search term
  const filteredPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(search.toLowerCase()),
  )

  return (
    <CContainer className="py-4">
      {/* Page Header */}
      <CRow className="mb-4">
        <CCol>
          <h2 className="text-2xl font-bold">Community</h2>
        </CCol>
        <CCol className="text-end">
          <Link to="/community/new">
            <CButton color="primary">Create Post</CButton>
          </Link>
        </CCol>
      </CRow>

      {/* Search Bar */}
      <CRow className="mb-4">
        <CCol md={6}>
          <CForm className="d-flex">
            <CFormInput
              type="search"
              placeholder="Search posts..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <CButton 
              type="button"
              className="ms-2  bg-primary"
              onClick={() => { /* optional onSearch logic */ }}
            >
              Search
            </CButton>
          </CForm>
        </CCol>
      </CRow>

      {/* Posts Grid */}
      <CRow xs={{ cols: 1, md: 2, lg: 3 }} className="g-4">
        {filteredPosts.map((post) => (
          <CCol key={post.id}>
            <CCard className="h-100">
              <CCardHeader as="h5">{post.title}</CCardHeader>
              <CCardBody>
                <p className="text-sm italic">by {post.author}</p>
                <p className="mb-3">{post.excerpt}</p>
                <Link to={`/community/${post.id}`}>
                  <CButton size="sm" color="primary">
                    Read More
                  </CButton>
                </Link>
              </CCardBody>
            </CCard>
          </CCol>
        ))}
      </CRow>
    </CContainer>
  )
}

export default CommunityPage
