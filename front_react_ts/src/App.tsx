import { useState } from 'react'
import { Card } from './components/Card'
import { Footer } from './components/Footer'
import { Form } from './components/Form'
import { initialContacts } from './data'
import type { Contact } from './types'

function App() {
  const [contacts, setContacts] = useState<Contact[]>(initialContacts)

  function addContact(contact: Contact) {
    setContacts((current) => [...current, contact])
  }

  return (
    <>
      <h1>Contact Book</h1>
      <Form onCreate={addContact} />
      <section className="list">
        {contacts.map((contact) => (
          <Card key={contact.id} contact={contact} />
        ))}
      </section>
      <Footer />
    </>
  )
}

export default App
