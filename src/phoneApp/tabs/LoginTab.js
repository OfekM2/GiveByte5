import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, SafeAreaView } from 'react-native';
import { loginStyles } from '../styles/LoginStyles';
import FormInput from '../components/FormInput';
import PrimaryButton from '../components/PrimaryButton';

export default function LoginTab({ navigation }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    // Basic stub for login action
    console.log("Login tapped with", username);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#ffffff' }}>
      <View style={loginStyles.container}>
        {/* Top Header */}
        <View style={loginStyles.header}>
          <Image 
            source={require('../assets/logo_cyan.png')} 
            style={loginStyles.logo} 
            resizeMode="contain" 
          />
          <TouchableOpacity style={loginStyles.switchPageBtn}>
            <Text style={loginStyles.switchPageText}>New to us? Sign Up</Text>
          </TouchableOpacity>
        </View>

        {/* Login Form */}
        <View style={loginStyles.formContainer}>
          <Text style={loginStyles.title}>Login</Text>

          <FormInput
            label="Username"
            value={username}
            onChangeText={setUsername}
            placeholder="Enter your username"
            autoCapitalize="none"
          />

          <FormInput
            label="Password"
            value={password}
            onChangeText={setPassword}
            placeholder="Enter your password"
            secureTextEntry={true}
            autoCapitalize="none"
          />

          <PrimaryButton title="Sign In" onPress={handleLogin} />
        </View>
      </View>
    </SafeAreaView>
  );
}
