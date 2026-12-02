import React, { Component, useEffect, useState } from 'react'
import PropTypes from 'prop-types'

export class Legacy extends Component {
  componentDidUpdate() {
    this.setState({ updated: true })
  }

  render() {
    const { updated } = this.state
    return <div title={this.props.title}>{String(updated)}</div>
  }
}

export default function List({ items, enabled }) {
  if (enabled) {
    useEffect(() => {}, [])
  }
  const [selected] = useState(null)
  return (
    <ul>
      {items.map((item) => (
        <li>{item}</li>
      ))}
      <img src="logo.png" />
      {selected}
    </ul>
  )
}

List.propTypes = {
  items: PropTypes.arrayOf(PropTypes.string).isRequired,
  enabled: PropTypes.bool.isRequired,
}
