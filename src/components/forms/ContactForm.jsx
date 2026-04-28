import { useState } from 'react'
import Button from '../buttons/Button'
import FormInput from './FormInput'
import FormTextarea from './FormTextarea'

const initialValues = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
}

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function ContactForm() {
  const [values, setValues] = useState(initialValues)
  const [touched, setTouched] = useState({})
  const [alertMessage, setAlertMessage] = useState('')

  const validate = (nextValues) => {
    const errors = {}

    if (!nextValues.fullName.trim()) {
      errors.fullName = 'Full name is required.'
    }

    if (!nextValues.email.trim()) {
      errors.email = 'Email address is required.'
    } else if (!emailRegex.test(nextValues.email)) {
      errors.email = 'Enter a valid email address.'
    }

    if (!nextValues.subject.trim()) {
      errors.subject = 'Subject is required.'
    }

    if (!nextValues.message.trim()) {
      errors.message = 'Message is required.'
    }

    return errors
  }

  const errors = validate(values)

  const handleChange = (field) => (event) => {
    const nextValues = { ...values, [field]: event.target.value }
    setValues(nextValues)
    setAlertMessage('')
  }

  const handleBlur = (field) => () => {
    setTouched((prev) => ({ ...prev, [field]: true }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setTouched({ fullName: true, email: true, subject: true, message: true })

    if (Object.keys(errors).length > 0) {
      setAlertMessage('Please fix the highlighted fields before submitting.')
      return
    }

    setAlertMessage('Message sent successfully. I will respond soon.')
    setValues(initialValues)
    setTouched({})
  }

  return (
    <form onSubmit={handleSubmit} className="row g-3">
      <div className="col-md-6">
        <FormInput
          id="fullName"
          label="Full Name"
          value={values.fullName}
          onChange={handleChange('fullName')}
          onBlur={handleBlur('fullName')}
          placeholder="Your name"
          error={touched.fullName ? errors.fullName : ''}
          required
        />
      </div>
      <div className="col-md-6">
        <FormInput
          id="email"
          label="Email Address"
          type="email"
          value={values.email}
          onChange={handleChange('email')}
          onBlur={handleBlur('email')}
          placeholder="name@example.com"
          error={touched.email ? errors.email : ''}
          required
        />
      </div>
      <div className="col-12">
        <FormInput
          id="subject"
          label="Subject"
          value={values.subject}
          onChange={handleChange('subject')}
          onBlur={handleBlur('subject')}
          placeholder="How can I help?"
          error={touched.subject ? errors.subject : ''}
          required
        />
      </div>
      <div className="col-12">
        <FormTextarea
          id="message"
          label="Message"
          value={values.message}
          onChange={handleChange('message')}
          onBlur={handleBlur('message')}
          placeholder="Write your message here"
          error={touched.message ? errors.message : ''}
          required
        />
      </div>
      {alertMessage ? (
        <div className="col-12">
          <div className="alert-banner">{alertMessage}</div>
        </div>
      ) : null}
      <div className="col-12 d-flex flex-wrap gap-2">
        <Button type="submit" variant="brand">
          Send Message
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            setValues(initialValues)
            setTouched({})
            setAlertMessage('Form reset.')
          }}
        >
          Reset
        </Button>
      </div>
    </form>
  )
}

export default ContactForm
