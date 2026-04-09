import React, { useEffect } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { Text, List, Button, Appbar, ActivityIndicator, Divider } from 'react-native-paper';
import { useNotificationStore } from '../../store/notification.store';
import { Notification } from '../../domain';

export default function NotificationsScreen() {
  const { notifications, loading, unreadCount, loadAll, markAsRead, markAllAsRead } = useNotificationStore();

  useEffect(() => { loadAll(); }, []);

  const renderItem = ({ item }: { item: Notification }) => (
    <List.Item
      title={item.title ?? item.message}
      description={item.message}
      titleStyle={!item.isRead ? styles.unreadTitle : undefined}
      style={!item.isRead ? styles.unreadItem : undefined}
      left={props => <List.Icon {...props} icon={getIcon(item.type)} />}
      right={() => !item.isRead ? <View style={styles.dot} /> : null}
      onPress={() => markAsRead(item.id)}
    />
  );

  return (
    <View style={styles.container}>
      <Appbar.Header>
        <Appbar.Content title="Notifications" subtitle={unreadCount() > 0 ? `${unreadCount()} unread` : undefined} />
        {unreadCount() > 0 && (
          <Appbar.Action icon="check-all" onPress={markAllAsRead} />
        )}
      </Appbar.Header>

      {loading ? (
        <ActivityIndicator style={styles.loader} size="large" />
      ) : notifications.length === 0 ? (
        <View style={styles.empty}>
          <Text variant="bodyLarge" style={styles.emptyText}>No notifications</Text>
        </View>
      ) : (
        <FlatList
          data={notifications}
          keyExtractor={item => item.id.toString()}
          renderItem={renderItem}
          ItemSeparatorComponent={Divider}
        />
      )}
    </View>
  );
}

function getIcon(type: string): string {
  const map: Record<string, string> = {
    task: 'checkbox-marked-circle-outline',
    project: 'folder',
    comment: 'comment',
    mention: 'at',
    deadline: 'clock-outline',
  };
  return map[type?.toLowerCase()] ?? 'bell';
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  loader: { marginTop: 48 },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  emptyText: { color: '#999' },
  unreadItem: { backgroundColor: '#e8f0fe' },
  unreadTitle: { fontWeight: 'bold' },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#6200ee', alignSelf: 'center', marginRight: 8 },
});
