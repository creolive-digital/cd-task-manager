import React, { useEffect } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Text, Card, Button, ActivityIndicator, Appbar } from 'react-native-paper';
import { useTaskStore } from '../../store/task.store';
import { useAuthStore } from '../../store/auth.store';
import { TaskItem } from '../../domain';
import PriorityChip from '../../components/tasks/PriorityChip';
import StatusChip from '../../components/tasks/StatusChip';

export default function DashboardScreen() {
  const { tasks, loading, loadAll } = useTaskStore();
  const { user, logout } = useAuthStore();

  useEffect(() => { loadAll(); }, []);

  const todoCount = tasks.filter(t => t.status === 'Todo').length;
  const inProgressCount = tasks.filter(t => t.status === 'InProgress').length;
  const doneCount = tasks.filter(t => t.status === 'Done').length;
  const overdue = tasks.filter(t => t.dueDate && new Date(t.dueDate) < new Date() && t.status !== 'Done');
  const recentTasks = tasks.slice(0, 5);

  return (
    <>
      <Appbar.Header>
        <Appbar.Content title={`Hello, ${user?.name ?? 'User'}`} subtitle="Dashboard" />
        <Appbar.Action icon="logout" onPress={logout} />
      </Appbar.Header>

      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        {loading ? (
          <ActivityIndicator style={styles.loader} size="large" />
        ) : (
          <>
            <View style={styles.statsRow}>
              <StatCard label="Todo" value={todoCount} color="#2196f3" />
              <StatCard label="In Progress" value={inProgressCount} color="#ff9800" />
              <StatCard label="Done" value={doneCount} color="#4caf50" />
              <StatCard label="Overdue" value={overdue.length} color="#f44336" />
            </View>

            <Text variant="titleMedium" style={styles.sectionTitle}>Recent Tasks</Text>
            {recentTasks.map(task => <TaskCard key={task.id} task={task} />)}
          </>
        )}
      </ScrollView>
    </>
  );
}

function StatCard({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <Card style={[styles.statCard, { borderTopColor: color, borderTopWidth: 3 }]}>
      <Card.Content style={styles.statContent}>
        <Text variant="headlineMedium" style={{ color, fontWeight: 'bold' }}>{value}</Text>
        <Text variant="bodySmall" style={styles.statLabel}>{label}</Text>
      </Card.Content>
    </Card>
  );
}

function TaskCard({ task }: { task: TaskItem }) {
  return (
    <Card style={styles.taskCard}>
      <Card.Content>
        <Text variant="titleSmall" numberOfLines={1}>{task.title}</Text>
        <View style={styles.chipRow}>
          <StatusChip status={task.status} />
          <PriorityChip priority={task.priority} />
        </View>
        {task.projectName && (
          <Text variant="bodySmall" style={styles.projectName}>{task.projectName}</Text>
        )}
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  content: { padding: 16 },
  loader: { marginTop: 48 },
  statsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 },
  statCard: { flex: 1, minWidth: '45%' },
  statContent: { alignItems: 'center', paddingVertical: 12 },
  statLabel: { color: '#666', marginTop: 2 },
  sectionTitle: { fontWeight: 'bold', marginBottom: 8 },
  taskCard: { marginBottom: 8 },
  chipRow: { flexDirection: 'row', gap: 6, marginTop: 6 },
  projectName: { color: '#666', marginTop: 4 },
});
