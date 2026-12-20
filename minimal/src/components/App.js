import React, { Component } from 'react'
import { gql } from 'apollo-boost'
import { Query } from 'react-apollo'
import logo from '../logo.svg'
import '../styles/App.css'
import InputName from './InputName'

class App extends Component {
  state = {
    validationError: '',
  }

  render() {
    return (
      <div className="App">
        <div className="App-header">
          <img src={logo} className="App-logo" alt="logo" />
          <Query query={HELLO_QUERY} variables={{ name: null }}>
            {props => {
              const { data, loading, error, refetch } = props
              if (loading) {
                return <div>Loading</div>
              }

              if (error) {
                console.error('GraphQL error:', error)
                return (
                  <div>
                    <p>Unable to load the greeting.</p>
                    <pre>{error.message}</pre>
                  </div>
                )
              }

              return (
                <div>
                  <p>What's your name?</p>
                  <InputName
                    onSubmit={name => {
                      const trimmedName = name.trim()
                      if (!trimmedName) {
                        this.setState({
                          validationError: 'Please enter your name.',
                        })
                        return
                      }

                      this.setState({ validationError: '' })
                      refetch({ name: trimmedName }).catch(apiError => {
                        console.error('GraphQL refetch error:', apiError)
                      })
                    }}
                  />
                  {this.state.validationError && (
                    <p role="alert">{this.state.validationError}</p>
                  )}
                  {data && data.hello && <h3>{data.hello}</h3>}
                </div>
              )
            }}
          </Query>
        </div>
      </div>
    )
  }
}

const HELLO_QUERY = gql`
  query GetHello($name: String) {
    hello(name: $name)
  }
`

export default App
