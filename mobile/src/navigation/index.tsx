import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAuthStore } from '../store/auth.store';
import { useNotificationStore } from '../store/notification.store';

import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';
import DashboardScreen from '../screens/dashboard/DashboardScreen';
import TaskListScreen from '../screens/tasks/TaskListScreen';
import TaskDetailScreen from '../screens/tasks/TaskDetailScreen';
import ProjectListScreen from '../screens/projects/ProjectListScreen';
import KanbanScreen from '../screens/kanban/KanbanScreen';
import NotificationsScreen from '../screens/notifications/NotificationsScreen';

export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
};

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

export type MainTabParamList = {
  Dashboard: undefined;
  Tasks: undefined;
  Kanban: undefined;
  Projects: undefined;
  Notifications: undefined;
};

export type TaskStackParamList = {
  TaskList: undefined;
  TaskDetail: { id: number };
};

const RootStack = createNativeStackNavigator<RootStackParamList>();
const AuthStack = createNativeStackNavigator<AuthStackParamList>();
const MainTab = createBottomTabNavigator<MainTabParamList>();
const TaskStack = createNativeStackNavigator<TaskStackParamList>();

function AuthNavigator() {
  return (
    <AuthStack.Navigator screenOptions={{ headerShown: false }}>
      <AuthStack.Screen name="Login" component={LoginScreen} />
      <AuthStack.Screen name="Register" component={RegisterScreen} />
    </AuthStack.Navigator>
  );
}

function TaskNavigator() {
  return (
    <TaskStack.Navigator>
      <TaskStack.Screen name="TaskList" component={TaskListScreen} options={{ title: 'Tasks' }} />
      <TaskStack.Screen name="TaskDetail" component={TaskDetailScreen} options={{ title: 'Task Detail' }} />
    </TaskStack.Navigator>
  );
}

function MainNavigator() {
  const unreadCount = useNotificationStore(s => s.unreadCount());

  return (
    <MainTab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          const icons: Record<string, string> = {
            Dashboard: 'view-dashboard',
            Tasks: 'checkbox-marked-circle-outline',
            Kanban: 'view-column',
            Projects: 'folder',
            Notifications: 'bell',
          };
          return <MaterialCommunityIcons name={icons[route.name] as any} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#6200ee',
        tabBarInactiveTintColor: 'gray',
        headerShown: false,
      })}
    >
      <MainTab.Screen name="Dashboard" component={DashboardScreen} />
      <MainTab.Screen name="Tasks" component={TaskNavigator} />
      <MainTab.Screen name="Kanban" component={KanbanScreen} />
      <MainTab.Screen name="Projects" component={ProjectListScreen} />
      <MainTab.Screen
        name="Notifications"
        component={NotificationsScreen}
        options={{ tabBarBadge: unreadCount > 0 ? unreadCount : undefined }}
      />
    </MainTab.Navigator>
  );
}

export default function AppNavigator() {
  const token = useAuthStore(s => s.token);

  return (
    <NavigationContainer>
      <RootStack.Navigator screenOptions={{ headerShown: false }}>
        {token ? (
          <RootStack.Screen name="Main" component={MainNavigator} />
        ) : (
          <RootStack.Screen name="Auth" component={AuthNavigator} />
        )}
      </RootStack.Navigator>
    </NavigationContainer>
  );
}
