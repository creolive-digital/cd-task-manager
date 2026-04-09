import React, { useEffect } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Text, Card, Appbar, ActivityIndicator, Chip } from 'react-native-paper';
import { useTaskStore } from '../../store/task.store';
import { TaskItem } from '../../domain';
import PriorityChip from '../../components/tasks/PriorityChip';

const COLUMNS: { key: TaskItem['status']; label: string; color: string }[] = [
  { key: 'Todo', label: 'To Do', color: '#9e9e9e' },
  { key: 'InProgress', label: 'In Progress', color: '#2196f3' },
  { key: 'Review', label: 'Review', color: '#ff9800' },
  { key: 'Done', label: 'Done', color: '#4caf50' },
];

export default function KanbanScreen() {
  const { tasks, loading, loadAll } = useTaskStore();

  useEffect(() => { loadAll(); }, []);

  return (
    <View style={styles.container}>
      <Appbar.Header>
        <Appbar.Content title="Kanban Board" />
      </Appbar.Header>

      {loading ? (
        <ActivityIndicator style={styles.loader} size="large" />
      ) : (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.board}>
          {COLUMNS.map(col => {
            const colTasks = tasks.filter(t => t.status === col.key);
            return (
              <View key={col.key} style={styles.column}>
                <View style={[styles.columnHeader, { borderTopColor: col.color }]}>
                  <Text variant="titleSmall" style={styles.columnTitle}>{col.label}</Text>
                  <Chip compact style={{ backgroundColor: col.color + '20' }} textStyle={{ color: col.color }}>
                    {colTasks.length}
                  </Chip>
                </View>
                <ScrollView showsVerticalScrollIndicator={false}>
                  {colTasks.map(task => (
                    <Card key={task.id} style={styles.taskCard}>
                      <Card.Content style={styles.taskContent}>
                        <Text variant="bodySmall" numberOfLines={2} style={styles.taskTitle}>{task.title}</Text>
                        <PriorityChip priority={task.priority} />
                        {task.assignedToName && (
                          <Text variant="bodySmall" style={styles.assignee}>{task.assignedToName}</Text>
                        )}
                      </Card.Content>
                    </Card>
                  ))}
                </ScrollView>
              </View>
            );
          })}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  loader: { marginTop: 48 },
  board: { padding: 12, gap: 12 },
  column: { width: 200, backgroundColor: '#eeeeee', borderRadius: 8, padding: 8, maxHeight: '90%' },
  columnHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderTopWidth: 3, paddingTop: 6, marginBottom: 8 },
  columnTitle: { fontWeight: 'bold' },
  taskCard: { marginBottom: 6 },
  taskContent: { paddingVertical: 8, gap: 4 },
  taskTitle: { fontWeight: '500' },
  assignee: { color: '#999', fontSize: 11 },
});
