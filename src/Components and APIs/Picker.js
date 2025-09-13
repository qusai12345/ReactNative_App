//Use React Native ==> (Web , Android , IOS).

import React, { Component } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';

class PickerEx extends Component {
    constructor(props) {
        super(props);
        this.state = {
            user: "qusai" // تحديد قيمة افتراضية
        };
    }

    updateUser = (user) => {
        this.setState({ user });
    };

    render() {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <Picker
                    selectedValue={this.state.user}
                    onValueChange={this.updateUser}
                    style={{ width: 200 }}
                >
                    <Picker.Item label="Qusai" value="qusai" />
                    <Picker.Item label="Loai" value="loai" />
                    <Picker.Item label="Rana" value="rana" />
                </Picker>
                <Text style={VarStyles.text}>{this.state.user}</Text>
            </View>
        );
    }
}

export default PickerEx;

const VarStyles = StyleSheet.create({
    text: {
        textAlign: 'center',
        fontSize: 30,
        color: 'red',
        marginTop: 20
    }
});
