
import { StatusBar } from 'expo-status-bar';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Pressable,
  ScrollView
} from 'react-native';
import { useState } from 'react';

export default function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isSignup, setIsSignup] = useState(true);

  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

  const [registeredName, setRegisteredName] = useState("");
  const [registeredPassword, setRegisteredPassword] = useState("");

  // Signup aur Login
  const handleAuth = () => {
    if (name.trim() === "" || password.trim() === "") {
      alert("Please enter name and password");
      return;
    }

    if (isSignup) {
      setRegisteredName(name.trim());
      setRegisteredPassword(password);
      setName("");
      setPassword("");
      setIsSignup(false);
      alert("Signup successful! Please Login");
    } else {
      if (
        name.trim() === registeredName &&
        password === registeredPassword
      ) {
        setIsLoggedIn(true);
        setName("");
        setPassword("");
      } else {
        alert("Wrong name or password");
      }
    }
  };

  // Add ya Update Task
  const handleTask = () => {
    if (task.trim() === "") {
      alert("Please enter a task");
      return;
    }

    if (editIndex !== null) {
      setTasks(tasks.map((item, index) =>
        index === editIndex
          ? { ...item, title: task.trim() }
          : item
      ));
      setEditIndex(null);
    } else {
      setTasks([
        ...tasks,
        { title: task.trim(), completed: false }
      ]);
    }

    setTask("");
  };

  // Complete ya Undo Task
  const toggleTask = (index) => {
    setTasks(tasks.map((item, i) =>
      i === index
        ? { ...item, completed: !item.completed }
        : item
    ));
  };

  // Delete Task
  const deleteTask = (index) => {
    setTasks(tasks.filter((item, i) => i !== index));

    if (editIndex === index) {
      setEditIndex(null);
      setTask("");
    } else if (editIndex !== null && editIndex > index) {
      setEditIndex(editIndex - 1);
    }
  };

  // Edit Task
  const editTask = (item, index) => {
    setTask(item.title);
    setEditIndex(index);
  };

  // Logout
  const logout = () => {
    setIsLoggedIn(false);
    setTask("");
    setEditIndex(null);
    setIsSignup(false);
  };

  return (
    <View style={styles.container}>

      <View style={styles.header}>
        <Text style={styles.title}>My Todo App</Text>
        <Text style={styles.subtitle}>
          Manage your daily tasks
        </Text>
      </View>

      {!isLoggedIn ? (
        <View style={styles.authContainer}>

          <Text style={styles.heading}>
            {isSignup ? "Sign Up" : "Login"}
          </Text>

          <TextInput
            placeholder="Enter your name"
            style={styles.input}
            value={name}
            onChangeText={setName}
          />

          <TextInput
            placeholder="Enter password"
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          <Pressable
            style={styles.mainButton}
            onPress={handleAuth}
          >
            <Text style={styles.buttonText}>
              {isSignup ? "Sign Up" : "Login"}
            </Text>
          </Pressable>

          <Pressable
            onPress={() => {
              setIsSignup(!isSignup);
              setName("");
              setPassword("");
            }}
          >
            <Text style={styles.link}>
              {isSignup
                ? "Already have an account? Login"
                : "Create new account"}
            </Text>
          </Pressable>

        </View>
      ) : (

        <ScrollView style={styles.todoContainer}>

          <Text style={styles.welcome}>
            Welcome, {registeredName}!
          </Text>

          <TextInput
            placeholder="Enter your task..."
            style={styles.input}
            value={task}
            onChangeText={setTask}
          />

          <Pressable
            style={styles.mainButton}
            onPress={handleTask}
          >
            <Text style={styles.buttonText}>
              {editIndex !== null ? "Update Task" : "Add Task"}
            </Text>
          </Pressable>

          {tasks.map((item, index) => (
            <View key={index} style={styles.taskRow}>

              <Text
                style={[
                  styles.taskText,
                  item.completed && styles.completedTask
                ]}
              >
                {item.title}
              </Text>

              <Pressable
                style={styles.smallButton}
                onPress={() => toggleTask(index)}
              >
                <Text style={styles.smallButtonText}>
                  {item.completed ? "Undo" : "Complete"}
                </Text>
              </Pressable>

              <Pressable
                style={styles.smallButton}
                onPress={() => editTask(item, index)}
              >
                <Text style={styles.smallButtonText}>
                  Edit
                </Text>
              </Pressable>

              <Pressable
                style={[styles.smallButton, styles.deleteButton]}
                onPress={() => deleteTask(index)}
              >
                <Text style={styles.smallButtonText}>
                  Delete
                </Text>
              </Pressable>

            </View>
          ))}

          <Pressable
            style={[styles.mainButton, styles.logoutButton]}
            onPress={logout}
          >
            <Text style={styles.buttonText}>Logout</Text>
          </Pressable>

        </ScrollView>
      )}

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f2f5',
  },

  header: {
    backgroundColor: 'blue',
    padding: 20,
    width: '100%',
  },

  title: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },

  subtitle: {
    color: 'white',
    fontSize: 14,
    marginTop: 5,
  },

  authContainer: {
    padding: 15,
    width: '100%',
  },

  todoContainer: {
    flex: 1,
    padding: 15,
    width: '100%',
  },

  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  welcome: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  input: {
    backgroundColor: 'white',
    width: '100%',
    padding: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ccc',
    marginBottom: 10,
  },

  mainButton: {
    backgroundColor: 'blue',
    width: '100%',
    padding: 15,
    borderRadius: 8,
    marginTop: 5,
    marginBottom: 15,
  },

  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },

  link: {
    color: 'blue',
    textAlign: 'center',
    marginTop: 10,
  },

  taskRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    backgroundColor: 'white',
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
    gap: 8,
  },

  taskText: {
    fontSize: 16,
    flex: 1,
  },

  completedTask: {
    textDecorationLine: 'line-through',
    color: 'gray',
  },

  smallButton: {
    backgroundColor: 'blue',
    padding: 8,
    borderRadius: 5,
  },

  smallButtonText: {
    color: 'white',
    fontSize: 12,
  },

  deleteButton: {
    backgroundColor: 'red',
  },

  logoutButton: {
    backgroundColor: 'gray',
    marginTop: 20,
  },
});
