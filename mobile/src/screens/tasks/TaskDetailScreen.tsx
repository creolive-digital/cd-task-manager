import React, { useEffect } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Text, Card, Button, ActivityIndicator, Chip } from 'react-native-paper';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { TaskStackParamList } from '../../navigation';
import { useTaskStore } from '../../store/task.store';
import PriorityChip from '../../components/tasks/PriorityChip';
import StatusChip from '../../components/tasks/StatusChip';

type Props = NativeStackScreenProps<TaskStackParamList, 'TaskDetail'>;

const NEXT_STATUS: Record<string, string> = {
  Todo: 'InProgress',
  InProgress: 'Review',
  Review: 'Done',
};

export default function TaskDetailScreen({ route }: Props) {
  const { id } = route.params;
  const { currentTask: task, currentTaskLoading: loading, loadById, updateStatus } = useTaskStore();

  useEffect(() => { loadById(id); }, [id]);

  if (loading) return <ActivityIndicator style={styles.loader} size="large" />;
  if (!task) return <Text style={styles.loader}>Task not found</Text>;

  const nextStatus = NEXT_STATUS[task.status];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="headlineSmall" style={styles.title}>{task.title}</Text>
          <View style={styles.chipRow}>
            <StatusChip status={task.status} />
            <PriorityChip priority={task.priority} />
          </View>

          {task.description ? (
            <>
              <Text variant="titleSmall" style={styles.label}>Description</Text>
              <Text variant="bodyMedium" style={styles.value}>{task.description}</Text>
            </>
          ) : null}

          <View style={styles.metaGrid}>
            {task.projectName && <MetaRow label="Project" value={task.projectName} />}
            {task.assignedToName && <MetaRow label="Assigned To" value={task.assignedToName} />}
            {task.dueDate && <MetaRow label="Due Date" value={new Date(task.dueDate).toLocaleDateString()} />}
            {task.createdAt && <MetaRow label="Created" value={new Date(task.createdAt).toLocaleDateString()} />}
          </View>
        </Card.Content>
      </Card>

      {nextStatus && task.status !== 'Done' && (
        <Button
          mode="contained"
          icon="arrow-right"
          onPress={() => updateStatus(task.id, nextStatus)}
          style={styles.progressBtn}
        >
          Move to {nextStatus === 'InProgress' ? 'In Progress' : nextStatus}
        </Button>
      )}
    </ScrollView>
  );
}

function MetaRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.metaRow}>
      <Text variant="bodySmall" style={styles.label}>{label}</Text>
      <Text variant="bodyMedium">{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  content: { padding: 16 },
  loader: { marginTop: 48, textAlign: 'center' },
  card: { marginBottom: 12 },
  title: { fontWeight: 'bold', marginBottom: 8 },
  chipRow: { flexDirection: 'row', gap: 6, marginBottom: 16 },
  label: { color: '#666', marginBottom: 2 },
  value: { marginBottom: 12 },
  metaGrid: { gap: 8, marginTop: 8 },
  metaRow: {},
  progressBtn: { marginTop: 8 },
});
