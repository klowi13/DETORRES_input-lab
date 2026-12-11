import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Button,
  Pressable,
  Switch,
  Alert,
  FlatList,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

const FAVORITE_FOODS = [
  { id: '1', name: '1. Adobo' },
  { id: '2', name: '2. Sinigang' },
  { id: '3', name: '3. Lechon' },
  { id: '4', name: '4. Halo-halo' },
  { id: '5', name: '5. Pancit' },
];

export default function App() {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [count, setCount] = useState(0);
  const [darkMode, setDarkMode] = useState(false);

  // Dynamic theme colors based on Switch state
  const theme = {
    bg: darkMode ? '#121212' : '#ffffff',
    text: darkMode ? '#f4f4f5' : '#18181b',
    subText: darkMode ? '#a1a1aa' : '#52525b',
    inputBg: darkMode ? '#1e1e1e' : '#ffffff',
    border: darkMode ? '#3f3f46' : '#d4d4d8',
    cardBg: darkMode ? '#1e1e1e' : '#f4f4f5',
  };

  const handleShowAlert = () => {
    Alert.alert(
      'Hello!',
      'You pressed the alert button.',
      [{ text: 'OK' }]
    );
  };

  const renderHeader = () => (
    <View>
      <Text style={[styles.headerTitle, { color: theme.text }]}>Input Lab</Text>

      {/* 1. Name TextInput */}
      <Text style={[styles.label, { color: theme.subText }]}>Your name</Text>
      <TextInput
        style={[
          styles.input,
          {
            backgroundColor: theme.inputBg,
            borderColor: theme.border,
            color: theme.text,
          },
        ]}
        placeholder="Enter your name"
        placeholderTextColor={theme.subText}
        value={name}
        onChangeText={setName}
      />
      <Text style={[styles.greeting, { color: theme.text }]}>
        Hello, {name.trim() ? name : 'Guest'}!
      </Text>

      {/* 2. Age TextInput (numeric keyboard + placeholder) */}
      <Text style={[styles.label, { color: theme.subText }]}>
        Age (numeric keyboard)
      </Text>
      <TextInput
        style={[
          styles.input,
          {
            backgroundColor: theme.inputBg,
            borderColor: theme.border,
            color: theme.text,
          },
        ]}
        placeholder="e.g. 19"
        placeholderTextColor={theme.subText}
        keyboardType="numeric"
        value={age}
        onChangeText={setAge}
      />

      {/* 3. Counter with built-in Button */}
      <Text style={[styles.label, { color: theme.subText }]}>Counter</Text>
      <View style={styles.counterRow}>
        <View style={styles.counterBtn}>
          <Button
            title="  -  "
            color="#52525b"
            onPress={() => setCount((prev) => prev - 1)}
          />
        </View>
        <Text style={[styles.countValue, { color: theme.text }]}>{count}</Text>
        <View style={styles.counterBtn}>
          <Button
            title="  +  "
            color="#52525b"
            onPress={() => setCount((prev) => prev + 1)}
          />
        </View>
      </View>

      {/* 4. Pressable custom reset button */}
      <Pressable
        onPress={() => setCount(0)}
        style={({ pressed }) => [
          styles.pressableBtn,
          { backgroundColor: pressed ? '#18181b' : '#3f3f46' },
        ]}
      >
        <Text style={styles.pressableText}>Reset counter (Pressable)</Text>
      </Pressable>

      {/* 5. Dark Mode Switch */}
      <View style={styles.switchRow}>
        <Text style={[styles.switchLabel, { color: theme.text }]}>
          Dark Mode
        </Text>
        <Switch
          value={darkMode}
          onValueChange={setDarkMode}
          trackColor={{ false: '#d4d4d8', true: '#556B2F' }}
          thumbColor={darkMode ? '#ffffff' : '#f4f4f5'}
        />
      </View>

      {/* 6. Alert Button */}
      <View style={styles.alertBtnWrapper}>
        <Button
          title="SHOW ALERT"
          color="#52525b"
          onPress={handleShowAlert}
        />
      </View>

      {/* 7. Section header for FlatList */}
      <Text style={[styles.sectionTitle, { color: theme.text }]}>
        Favorite Foods
      </Text>
    </View>
  );

  return (
    <SafeAreaProvider>
      <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.bg }]}>
        <FlatList
          data={FAVORITE_FOODS}
          keyExtractor={(item) => item.id}
          ListHeaderComponent={renderHeader}
          contentContainerStyle={styles.listContainer}
          renderItem={({ item }) => (
            <View
              style={[
                styles.foodItem,
                {
                  backgroundColor: theme.cardBg,
                  borderColor: theme.border,
                },
              ]}
            >
              <Text style={[styles.foodText, { color: theme.text }]}>
                {item.name}
              </Text>
            </View>
          )}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  listContainer: {
    padding: 20,
    paddingBottom: 40,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  label: {
    fontSize: 13,
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    marginBottom: 12,
  },
  greeting: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 18,
  },
  counterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  counterBtn: {
    width: 75,
    borderRadius: 6,
    overflow: 'hidden',
  },
  countValue: {
    fontSize: 26,
    fontWeight: 'bold',
  },
  pressableBtn: {
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 18,
  },
  pressableText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 15,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  switchLabel: {
    fontSize: 16,
    fontWeight: '600',
  },
  alertBtnWrapper: {
    marginBottom: 24,
    borderRadius: 6,
    overflow: 'hidden',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  foodItem: {
    padding: 14,
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 8,
  },
  foodText: {
    fontSize: 15,
  },
});