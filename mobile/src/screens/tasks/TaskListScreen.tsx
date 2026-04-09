import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { Appbar, Card, Text, FAB, Searchbar, ActivityIndicator, Chip } from 'react-native-paper';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { TaskStackParamList } from '../../navigation';
import { useTaskStore } from '../../store/task.store';
import { TaskItem } from '../../domain';
import PriorityChip from '../../components/tasks/PriorityChip';
import StatusChip from '../../components/tasks/StatusChip';

type Props = NativeStackScreenProps<TaskStackParamList, 'TaskList'>;

const STATUS_FILTERS = ['All', 'Todo', 'InProgress', 'Review', 'Done'];

export default function TaskListScreen({ navigation }: Props) {
  const { tasks, loading, loadAll } = useTaskStore();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  useEffect(() => { loadAll(); }, []);

  const filtered = tasks.filter(t => {
    const matchSearch = t.title.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'All' || t.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const renderItem = ({ item }: { item: TaskItem }) => (
    <Card style={styles.card} onPress={() => navigation.navigate('TaskDetail', { id: item.id })}>
      <Card.Content>
        <Text variant="titleSmall" numberOfLines={2}>{item.title}</Text>
        <View style={styles.chipRow}>
          <StatusChip status={item.status} />
          <PriorityChip priority={item.priority} />
        </View>
        {item.projectName && (
          <Text variant="bodySmall" style={styles.meta}>{item.projectName}</Text>
        )}
        {item.dueDate && (
          <Text variant="bodySmall" style={[styles.meta, isOverdue(item) && styles.overdue]}>
            Due: {new Date(item.dueDate).toLocaleDateString()}
          </Text>
        )}
      </Card.Content>
    </Card>
  );

  return (
    <View style={styles.container}>
      <Searchbar
        placeholder="Search tasks..."
        value={search}
        onChangeText={setSearch}
        style={styles.searchbar}
      />
      <View style={styles.filterRow}>
        {STATUS_FILTERS.map(s => (
          <Chip
            key={s}
            selected={statusFilter === s}
            onPress={() => setStatusFilter(s)}
            style={styles.filterChip}
            compact
          >
            {s === 'InProgress' ? 'In Progress' : s}
          </Chip>
        ))}
      </View>

      {loading ? (
        <ActivityIndicator style={styles.loader} size="large" />
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={item => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
        />
      )}

      <FAB icon="plus" style={styles.fab} onPress={() => {}} label="New Task" />
    </View>
  );
}

function isOverdue(task: TaskItem) {
  return task.dueDate && new Date(task.dueDate) < new Date() && task.status !== 'Done';
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  searchbar: { margin: 12, marginBottom: 4 },
  filterRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, paddingHorizontal: 12, paddingBottom: 8 },
  filterChip: {},
  loader: { marginTop: 48 },
  list: { padding: 12 },
  card: { marginBottom: 8 },
  chipRow: { flexDirection: 'row', gap: 6, marginTop: 6 },
  meta: { color: '#666', marginTop: 4, fontSize: 12 },
  overdue: { color: '#f44336' },
  fab: { position: 'absolute', right: 16, bottom: 16 },
});
