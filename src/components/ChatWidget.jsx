import React, { useState } from 'react'
import {
  CCard,
  CCardHeader,
  CCardBody,
  CForm,
  CFormInput,
  CButton,
} from '@coreui/react'

// Simple chatbot widget using a free API (e.g., api.quotable.io)
const ChatWidget = () => {
  const [messages, setMessages] = useState([
    { from: 'bot', text: 'Hello! How can I help you today?' },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  const sendMessage = async (e) => {
    e.preventDefault()
    if (!input.trim()) return

    // Add user message
    setMessages((prev) => [...prev, { from: 'user', text: input }])
    setInput('')
    setLoading(true)

    try {
      const response = await fetch('https://api.quotable.io/random')
      const data = await response.json()
      setMessages((prev) => [...prev, { from: 'bot', text: data.content }])
    } catch (err) {
      setMessages((prev) => [...prev, { from: 'bot', text: 'Error fetching reply.' }])
    } finally {
      setLoading(false)
    }
  }

  return (

    <CCard className="w-25 mt-10 px-2 ml-7 bg-white mb-4">
      <CCardHeader className="bg-blue-600 text-red py-2 px-4 ">
        <b>Chat Widget</b>
      </CCardHeader>
      <CCardBody className="p-2 flex flex-col space-y-2 h-64 overflow-y-auto">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={
              msg.from === 'user'
                ? 'flex justify-end'
                : 'flex justify-start'
            }
          >
            <div
              className={
                `px-3 py-1 rounded-lg max-w-[80%] text-sm whitespace-pre-wrap ` +
                (msg.from === 'user'
                  ? 'bg-blue-100 text-blue-800'
                  : 'bg-gray-100 text-gray-800')
              }
            >
              {msg.text}
            </div>
          </div>
        ))}
      </CCardBody>
      <CForm onSubmit={sendMessage} className="flex items-center p-2">
        <CFormInput
          placeholder="Type a message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-grow rounded-l-lg border border-gray-300"
          disabled={loading}
        />
        <CButton
          type="submit"
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-r-lg"
        >
          Send
        </CButton>
      </CForm>
    </CCard>
  )
}

export default ChatWidget
