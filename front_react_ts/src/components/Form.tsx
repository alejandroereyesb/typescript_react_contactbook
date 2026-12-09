import { type FormEvent } from 'react'
import type { Contact } from '../types'

type FormProps = {
  onCreate: (contact: Contact) => void
}

export function Form({ onCreate }: FormProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)

    const fname = String(data.get('fname') ?? '').trim()
    const surname = String(data.get('surname') ?? '').trim()
    const picture = String(data.get('picture') ?? '').trim()
    const home = Number(data.get('homePhone'))
    const mobile = Number(data.get('mobilePhone'))

    if (
      !fname ||
      !surname ||
      !picture ||
      Number.isNaN(home) ||
      Number.isNaN(mobile)
    ) {
      return
    }

    onCreate({
      id: Date.now(),
      fname,
      surname,
      phone: [home, mobile],
      picture,
    })

    form.reset()
  }

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="fname">Name:</label>
        <input id="fname" name="fname" type="text" required />
      </div>
      <div>
        <label htmlFor="surname">Surname:</label>
        <input id="surname" name="surname" type="text" required />
      </div>
      <div>
        <label htmlFor="homePhone">Home phone number:</label>
        <input id="homePhone" name="homePhone" type="tel" required />
      </div>
      <div>
        <label htmlFor="mobilePhone">Mobile phone number:</label>
        <input id="mobilePhone" name="mobilePhone" type="tel" required />
      </div>
      <div>
        <label htmlFor="picture">Picture URL:</label>
        <input id="picture" name="picture" type="url" required />
      </div>
      <button type="submit">Save contact</button>
    </form>
  )
}
