import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import UserCard from './UserCard';

export default function App() {
  const users = [
    { id: 1, name: 'John', role: 'Product Manager' },
    { id: 2, name: 'Raj', role: 'Software Engineer' },
    { id: 3, name: 'Prakash', role: 'UX Designer' },
    { id: 4, name: 'Evan', role: 'Data Analyst' },
    { id: 5, name: 'Benny', role: 'DevOps Engineer' },
  ];

  return (
    <View  style={{ paddingTop: 100 }}>
      <ScrollView>
        {users.map((user) => (
          <UserCard
            key={user.id}
            userId={user.id}
            name={user.name}
            role={user.role}
          />
        ))}
      </ScrollView>
      <StatusBar style="auto" />
    </View>
  );
}


