import React, { useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { createLoginStyles } from './LoginScreen.styles';
import FormInput from '../../components/FormInput';
import PrimaryButton from '../../components/PrimaryButton';
import { login } from '../../services/api';

export default function LoginScreen({ navigation }) {
  const { colors } = useTheme();
  const loginStyles = createLoginStyles(colors);

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);

  const handleLogin = async () => {
    try {
      setError(null);
      const response = await login(username, password);
      if (response && response.success) {
        navigation.replace('Main');
      }
    } catch (err) {
      console.log('Login failed:', err);
      setError(err.message || 'Login failed. Please try again.');
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.white }}>
      <View style={loginStyles.container}>
        {/* Top Header */}
        <View style={loginStyles.header}>
          <Image 
            source={require('../../assets/images/logo_cyan.png')} 
            style={loginStyles.logo} 
            resizeMode="contain" 
          />
          <TouchableOpacity style={loginStyles.switchPageBtn} onPress={() => navigation.navigate('Register')}>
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

          {!!error && <Text style={loginStyles.errorText}>{error}</Text>}

          <PrimaryButton title="Sign In" onPress={handleLogin} />
        </View>
      </View>
    </SafeAreaView>
  );
}
