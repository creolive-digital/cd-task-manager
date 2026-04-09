import React, { useEffect } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { Text, Card, Chip, ActivityIndicator, FAB, Appbar } from 'react-native-paper';
import { useProjectStore } from '../../store/project.store';
import { Project } from '../../domain';

const statusColors: Record<string, string> = {
  Active: '#4caf50',
  OnHold: '#ff9800',
  Completed: '#2196f3',
  Archived: '#9e9e9e',
};

export default function ProjectListScreen() {
  const { projects, loading, loadAll } = useProjectStore();

  useEffect(() => { loadAll(); }, []);

  const renderItem = ({ item }: { item: Project }) => (
    <Card style={styles.card}>
      <Card.Content>
        <View style={styles.row}>
          <Text variant="titleSmall" style={styles.name} numberOfLines={1}>{item.name}</Text>
          <Chip
            compact
            style={{ backgroundColor: (statusColors[item.status] ?? '#9e9e9e') + '20' }}
            textStyle={{ color: statusColors[item.status] ?? '#9e9e9e', fontSize: 11 }}
          >
            {item.status}
          </Chip>
        </View>
        {item.description ? (
          <Text variant="bodySmall" style={styles.desc} numberOfLines={2}>{item.description}</Text>
        ) : null}
        <View style={styles.metaRow}>
          {item.clientName && <Text variant="bodySmall" style={styles.meta}>{item.clientName}</Text>}
          {item.taskCount !== undefined && (
            <Text variant="bodySmall" style={styles.meta}>{item.taskCount} tasks</Text>
          )}
        </View>
      </Card.Content>
    </Card>
  );

  return (
    <View style={styles.container}>
      <Appbar.Header>
        <Appbar.Content title="Projects" />
      </Appbar.Header>

      {loading ? (
        <ActivityIndicator style={styles.loader} size="large" />
      ) : (
        <FlatList
          data={projects}
          keyExtractor={item => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
        />
      )}

      <FAB icon="plus" style={styles.fab} onPress={() => {}} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  loader: { marginTop: 48 },
  list: { padding: 12 },
  card: { marginBottom: 8 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  name: { flex: 1, fontWeight: 'bold', marginRight: 8 },
  desc: { color: '#666', marginTop: 4 },
  metaRow: { flexDirection: 'row', gap: 12, marginTop: 6 },
  meta: { color: '#999' },
  fab: { position: 'absolute', right: 16, bottom: 16 },
});
