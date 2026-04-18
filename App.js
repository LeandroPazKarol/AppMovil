import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { validateEmail, validatePhone, getPasswordStrength } from './validators';

export default function App() {
  const [form, setForm] = useState({
    nombre: '',
    correo: '',
    password: '',
    confirmarPassword: '',
    telefono: ''
  });

  const [errors, setErrors] = useState({
    nombre: '',
    correo: '',
    password: '',
    confirmarPassword: '',
    telefono: ''
  });

  const [strength, setStrength] = useState({ label: '', color: 'transparent' });

  const handleChange = (name, value) => {
    const updatedForm = { ...form, [name]: value };
    setForm(updatedForm);

    let errorMsg = '';

    // Validaciones
    if (name === 'nombre' && value.trim().length < 3) {
      errorMsg = 'Nombre demasiado corto';
    }

    if (name === 'correo' && value && !validateEmail(value)) {
      errorMsg = 'Email inválido';
    }

    if (name === 'telefono' && value && !validatePhone(value)) {
      errorMsg = 'Deben ser 9 números';
    }

    if (name === 'password') {
      setStrength(getPasswordStrength(value));
    }

    // Validación de contraseñas
    if (name === 'confirmarPassword' && value !== updatedForm.password) {
      errorMsg = 'Las contraseñas no coinciden';
    }

    if (name === 'password' && updatedForm.confirmarPassword && value !== updatedForm.confirmarPassword) {
      setErrors(prev => ({
        ...prev,
        confirmarPassword: 'Las contraseñas no coinciden'
      }));
    }

    setErrors(prev => ({
      ...prev,
      [name]: errorMsg
    }));
  };

  const handleRegister = () => {
    console.log("Botón presionado");

    // Verificar campos vacíos
    const camposIncompletos = Object.values(form).some(value => value.trim() === '');

    // Verificar errores
    const tieneErrores = Object.values(errors).some(error => error);

    if (camposIncompletos) {
      Alert.alert('Atención', 'Por favor, completa todos los campos.');
      return;
    }

    if (tieneErrores) {
      Alert.alert('Error', 'Corrige los errores antes de continuar.');
      return;
    }

    Alert.alert('¡Éxito!', 'Registro completado correctamente');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Registro de Usuario</Text>

      <TextInput
        style={styles.input}
        placeholder="Nombre Completo"
        onChangeText={(val) => handleChange('nombre', val)}
      />
      {errors.nombre ? <Text style={styles.errorText}>{errors.nombre}</Text> : null}

      <TextInput
        style={[styles.input, errors.correo ? styles.inputError : null]}
        placeholder="Correo Electrónico"
        keyboardType="email-address"
        autoCapitalize="none"
        onChangeText={(val) => handleChange('correo', val)}
      />
      {errors.correo ? <Text style={styles.errorText}>{errors.correo}</Text> : null}

      <TextInput
        style={styles.input}
        placeholder="Teléfono (9 dígitos)"
        keyboardType="numeric"
        maxLength={9}
        onChangeText={(val) => handleChange('telefono', val)}
      />
      {errors.telefono ? <Text style={styles.errorText}>{errors.telefono}</Text> : null}

      <TextInput
        style={styles.input}
        placeholder="Contraseña"
        secureTextEntry
        onChangeText={(val) => handleChange('password', val)}
      />
      {form.password ? (
        <Text style={[styles.strengthText, { color: strength.color }]}>
          Seguridad: {strength.label}
        </Text>
      ) : null}

      <TextInput
        style={styles.input}
        placeholder="Confirmar Contraseña"
        secureTextEntry
        onChangeText={(val) => handleChange('confirmarPassword', val)}
      />
      {errors.confirmarPassword ? (
        <Text style={styles.errorText}>{errors.confirmarPassword}</Text>
      ) : null}

      <TouchableOpacity style={styles.button} onPress={handleRegister}>
        <Text style={styles.buttonText}>Registrarme</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 30,
    justifyContent: 'center',
    flexGrow: 1,
    backgroundColor: '#f5f5f5'
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
    color: '#333'
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 15,
    marginBottom: 5,
    borderRadius: 10
  },
  inputError: {
    borderColor: 'red'
  },
  errorText: {
    color: 'red',
    fontSize: 12,
    marginBottom: 10,
    marginLeft: 5
  },
  strengthText: {
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'right'
  },
  button: {
    backgroundColor: '#4A90E2',
    padding: 18,
    borderRadius: 10,
    marginTop: 20
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16
  }
});