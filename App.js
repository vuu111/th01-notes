import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import {
  Platform,
  SafeAreaView,
  StatusBar as RNStatusBar,
  StyleSheet,
  View,
} from 'react-native';
import NoteDetailScreen from './src/screens/NoteDetailScreen';
import NoteFormScreen from './src/screens/NoteFormScreen';
import NotesListScreen from './src/screens/NotesListScreen';

const INITIAL_NOTES = [
  {
    id: '1',
    title: 'Ôn tập component và props',
    content:
      'Tách giao diện thành các component nhỏ có thể tái sử dụng như NoteCard. Truyền dữ liệu xuống bằng props và gọi callback khi người dùng nhấn vào mục.',
    updatedAt: '2026-12-20T08:30:00.000Z',
  },
  {
    id: '2',
    title: 'Quản lý state bằng useState',
    content:
      'Dùng useState để lưu danh sách ghi chú, màn hình hiện tại, id ghi chú đang xem và từ khóa tìm kiếm. Luôn tạo mảng mới khi cập nhật state thay vì sửa trực tiếp.',
    updatedAt: '2026-12-21T14:15:00.000Z',
  },
];

export default function App() {
  const [notes, setNotes] = useState(INITIAL_NOTES);
  const [screen, setScreen] = useState('list'); // 'list' | 'detail' | 'form'
  const [selectedNoteId, setSelectedNoteId] = useState(null);
  const [editingNoteId, setEditingNoteId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const selectedNote = notes.find((item) => item.id === selectedNoteId) || null;
  const editingNote = notes.find((item) => item.id === editingNoteId) || null;

  const handleOpenDetail = (noteId) => {
    setSelectedNoteId(noteId);
    setScreen('detail');
  };

  const handleOpenCreate = () => {
    setEditingNoteId(null);
    setScreen('form');
  };

  const handleOpenEdit = (noteId) => {
    setEditingNoteId(noteId);
    setScreen('form');
  };

  const handleSaveNote = ({ title, content }) => {
    const now = new Date().toISOString();

    if (editingNoteId) {
      setNotes((prev) =>
        prev.map((note) =>
          note.id === editingNoteId
            ? { ...note, title, content, updatedAt: now }
            : note
        )
      );
      setSelectedNoteId(editingNoteId);
      setEditingNoteId(null);
      setScreen('detail');
      return;
    }

    const newId = String(Date.now());
    const newNote = {
      id: newId,
      title,
      content,
      updatedAt: now,
    };
    setNotes((prev) => [newNote, ...prev]);
    setSelectedNoteId(newId);
    setScreen('detail');
  };

  const handleDeleteNote = (noteId) => {
    setNotes((prev) => prev.filter((note) => note.id !== noteId));
    setSelectedNoteId(null);
    setEditingNoteId(null);
    setScreen('list');
  };

  const handleCancelForm = () => {
    if (editingNoteId) {
      setSelectedNoteId(editingNoteId);
      setEditingNoteId(null);
      setScreen('detail');
      return;
    }
    setScreen('list');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <View style={styles.wrapper}>
        {screen === 'list' ? (
          <NotesListScreen
            notes={notes}
            searchQuery={searchQuery}
            onChangeSearch={setSearchQuery}
            onSelectNote={handleOpenDetail}
            onCreateNote={handleOpenCreate}
          />
        ) : null}

        {screen === 'detail' ? (
          <NoteDetailScreen
            note={selectedNote}
            onBack={() => setScreen('list')}
            onEdit={handleOpenEdit}
            onDelete={handleDeleteNote}
          />
        ) : null}

        {screen === 'form' ? (
          <NoteFormScreen
            initialNote={editingNote}
            onSave={handleSaveNote}
            onCancel={handleCancelForm}
          />
        ) : null}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FAF8F5',
    paddingTop: Platform.OS === 'android' ? RNStatusBar.currentHeight || 0 : 0,
  },
  wrapper: {
    flex: 1,
  },
});
