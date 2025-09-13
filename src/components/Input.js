import React, { Component } from 'react';

class Inputs extends Component {
    state = {
        email: '',
        password: ''
    };

    handleEmail = (event) => {
        this.setState({ email: event.target.value });
    };

    handlePassword = (event) => {
        this.setState({ password: event.target.value });
    };

    login = () => {
        const { email, password } = this.state;
        alert(`Email: ${email} \nPassword: ${password}`);
    };

    render() {
        return (
            <div style={{ padding: '20px', maxWidth: '300px', margin: 'auto', textAlign: 'center' }}>
                <label>Email:</label>
                <input 
                    type="email" 
                    placeholder="Enter email" 
                    value={this.state.email}
                    onChange={this.handleEmail}
                    style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
                />
                <label>Password:</label>
                <input 
                    type="password" 
                    placeholder="Enter password" 
                    value={this.state.password}
                    onChange={this.handlePassword}
                    style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
                />
                <button onClick={this.login} style={{ width: '107%', padding: '10px', background: 'blue', color: 'white', border: 'none' }}>
                    Login
                </button>
            </div>
        );
    }
}

export default Inputs;
