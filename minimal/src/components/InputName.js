import React, { Component } from 'react'

export default class InputName extends Component {
  constructor(props) {
    super(props)

    this.state = {
      name: '',
    }
  }

  render() {
    return (
      <form
        onSubmit={event => {
          event.preventDefault()
          this.props.onSubmit(this.state.name)
        }}
      >
        <input
          type="text"
          value={this.state.name}
          placeholder="Enter your name"
          onChange={e => {
            this.setState({ name: e.target.value })
          }}
        />
        <button type="submit">Send</button>
      </form>
    )
  }
}
