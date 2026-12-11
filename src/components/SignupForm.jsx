import React, { useState } from 'react';
import MailChimp from 'react-mailchimp-subscribe';
import styled from '@emotion/styled';

import { Panel } from './Layout';

// [
//   {
//     name: 'EMAIL',
//     placeholder: 'Email',
//     type: 'email',
//     required: true,
//   },
//   {
//     name: 'FNAME',
//     placeholder: 'First Name',
//     type: 'text',
//     required: true,
//   },
//   {
//     name: 'LNAME',
//     placeholder: 'Last Name',
//     type: 'text',
//     required: true,
//   },
// ]

const Card = styled.div`
  background: ${({ theme }) => theme.tint};
  border-radius: 16px;
  padding: 32px;

  @media (max-width: 600px) {
    padding: 24px 20px;
  }

  h3 {
    margin-top: 0;
    font-size: 1.3rem;
  }
`;

const Form = styled.form`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px 20px;
  margin-top: 20px;

  @media (max-width: 600px) {
    grid-template-columns: minmax(0, 1fr);
  }

  .field {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .full {
    grid-column: 1 / -1;
  }

  label {
    font-size: 15px;
    font-weight: 600;
  }

  .required {
    color: #c0392b;
  }

  .note {
    font-size: 13px;
    color: ${({ theme }) => theme.muted};
  }

  input[type='text'],
  input[type='email'] {
    border: 1.5px solid #d6d4e3;
    border-radius: 8px;
    background-color: white;
    padding: 11px 14px;
    font-size: 16px;
    transition: border-color 0.15s ease, box-shadow 0.15s ease;

    &:focus {
      outline: none;
      border-color: ${({ theme }) => theme.blue};
      box-shadow: 0 0 0 3px rgba(47, 45, 95, 0.15);
    }
  }

  .actions {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
  }

  button[type='submit'] {
    border: none;
    border-radius: 999px;
    color: white;
    background-color: ${({ theme }) => theme.blue};
    font-weight: 600;
    padding: 11px 26px;
    cursor: pointer;
    transition: background-color 0.15s ease;

    &:hover {
      background-color: ${({ theme }) => theme.blueDark};
    }
  }
`;

const SignupForm = ({ text }) => {
  const [email, setEmail] = useState('');
  const [fname, setFname] = useState('');
  const [lname, setLname] = useState('');

  return (
    <Panel>
      <MailChimp
        url="https://topthornarena.us4.list-manage.com/subscribe/post?u=21f7dd026528bab3a75bda6b5&amp;id=b1c6ea6e11"
        render={({ status, message, subscribe }) => {
          return (
            <Card>
              <h3>{text}</h3>
              <Form
                onSubmit={(evt) => {
                  evt.preventDefault();
                  if (email && fname && lname && email.includes('@')) {
                    subscribe({ EMAIL: email, FNAME: fname, LNAME: lname });
                  }
                }}
              >
                <div className="field full">
                  <label htmlFor="signup-email">
                    Email <span className="required">*</span>
                  </label>
                  <input
                    id="signup-email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label htmlFor="signup-fname">
                    First Name <span className="required">*</span>
                  </label>
                  <input
                    id="signup-fname"
                    type="text"
                    name="fname"
                    autoComplete="given-name"
                    required
                    value={fname}
                    onChange={(e) => setFname(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label htmlFor="signup-lname">
                    Last Name <span className="required">*</span>
                  </label>
                  <input
                    id="signup-lname"
                    type="text"
                    name="lname"
                    autoComplete="family-name"
                    required
                    value={lname}
                    onChange={(e) => setLname(e.target.value)}
                  />
                </div>
                <div className="actions full">
                  <span className="note">* required</span>
                  <button type="submit">Subscribe</button>
                </div>
              </Form>
              {status === 'sending' && <p>Sending...</p>}
              {status === 'success' && (
                <p dangerouslySetInnerHTML={{ __html: message }} />
              )}
              {status === 'error' && (
                <p>
                  Sorry, that didn't work.{' '}
                  <a
                    href="https://mailchi.mp/7b8b794317ca/topthorn-newsletter"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Please click here to sign up through MailChimp
                  </a>
                </p>
              )}
            </Card>
          );
        }}
      />
    </Panel>
  );
};

export default SignupForm;
