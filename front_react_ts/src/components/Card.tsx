import type { Contact } from '../types'

type CardProps = {
  contact: Contact
}

export function Card({ contact }: CardProps) {
  const [home, mobile] = contact.phone

  return (
    <article className="contact">
      <img src={contact.picture} alt={`${contact.fname} ${contact.surname}`} />
      <p>Name: {contact.fname}</p>
      <p>Surname: {contact.surname}</p>
      <p>Home phone number: {home}</p>
      <p>Mobile phone number: {mobile}</p>
    </article>
  )
}
