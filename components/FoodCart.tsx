import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, TextInput, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Plus, Minus } from 'lucide-react-native';
import { FoodItem } from '@/types/shopping';
import { useShopping } from '@/hooks/shopping-store';

interface FoodCardProps {
  item: FoodItem;
}

export default function FoodCard({ item }: FoodCardProps) {
  const { addToCart } = useShopping();
  const [buyerName, setBuyerName] = useState<string>('');
  const [buyerType, setBuyerType] = useState<'student' | 'teacher'>('student');
  const [notes, setNotes] = useState<string>('');
  const [showDetails, setShowDetails] = useState<boolean>(false);

  const formatPrice = (price: number) => {
    return `${price.toLocaleString('vi-VN')}đ`;
  };

  const handleAddToCart = () => {
    if (!buyerName.trim()) {
      Alert.alert('Thông báo', 'Vui lòng nhập tên người mua');
      return;
    }

    addToCart(item, buyerName.trim(), buyerType, notes.trim() || undefined);
    Alert.alert('Thành công', `Đã thêm ${item.name} vào giỏ hàng`);
    setBuyerName('');
    setNotes('');
    setShowDetails(false);
  };

  if (!showDetails) {
    return (
      <TouchableOpacity style={styles.card} onPress={() => setShowDetails(true)}>
        <LinearGradient
          colors={['#FF6B35', '#F7931E']}
          style={styles.gradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.cardContent}>
            <Text style={styles.emoji}>{item.emoji}</Text>
            <Text style={styles.itemName}>{item.name}</Text>
            <Text style={styles.price}>{formatPrice(item.price)}</Text>
          </View>
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  return (
    <View style={styles.detailCard}>
      <LinearGradient
        colors={['#FFFFFF', '#F8F9FA']}
        style={styles.detailGradient}
      >
        <View style={styles.detailHeader}>
          <Text style={styles.detailEmoji}>{item.emoji}</Text>
          <View style={styles.detailInfo}>
            <Text style={styles.detailName}>{item.name}</Text>
            <Text style={styles.detailPrice}>{formatPrice(item.price)}</Text>
          </View>
        </View>

        <View style={styles.inputSection}>
          <Text style={styles.inputLabel}>Tên người mua:</Text>
          <TextInput
            style={styles.textInput}
            value={buyerName}
            onChangeText={setBuyerName}
            placeholder="Nhập tên..."
            placeholderTextColor="#9CA3AF"
          />

          <Text style={styles.inputLabel}>Loại:</Text>
          <View style={styles.typeSelector}>
            <TouchableOpacity
              style={[styles.typeButton, buyerType === 'student' && styles.typeButtonActive]}
              onPress={() => setBuyerType('student')}
            >
              <Text style={[styles.typeButtonText, buyerType === 'student' && styles.typeButtonTextActive]}>
                Học sinh
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.typeButton, buyerType === 'teacher' && styles.typeButtonActive]}
              onPress={() => setBuyerType('teacher')}
            >
              <Text style={[styles.typeButtonText, buyerType === 'teacher' && styles.typeButtonTextActive]}>
                Giáo viên
              </Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.inputLabel}>Ghi chú (tùy chọn):</Text>
          <TextInput
            style={[styles.textInput, styles.notesInput]}
            value={notes}
            onChangeText={setNotes}
            placeholder="Ví dụ: không cay, thêm rau..."
            placeholderTextColor="#9CA3AF"
            multiline
          />
        </View>

        <View style={styles.actionButtons}>
          <TouchableOpacity
            style={styles.cancelButton}
            onPress={() => setShowDetails(false)}
          >
            <Text style={styles.cancelButtonText}>Hủy</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.addButton}
            onPress={handleAddToCart}
          >
            <LinearGradient
              colors={['#FF6B35', '#F7931E']}
              style={styles.addButtonGradient}
            >
              <Text style={styles.addButtonText}>Thêm vào giỏ</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  gradient: {
    padding: 20,
  },
  cardContent: {
    alignItems: 'center',
  },
  emoji: {
    fontSize: 32,
    marginBottom: 8,
  },
  itemName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 4,
  },
  price: {
    fontSize: 14,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  detailCard: {
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
  },
  detailGradient: {
    padding: 20,
  },
  detailHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  detailEmoji: {
    fontSize: 48,
    marginRight: 16,
  },
  detailInfo: {
    flex: 1,
  },
  detailName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 4,
  },
  detailPrice: {
    fontSize: 18,
    color: '#FF6B35',
    fontWeight: '600',
  },
  inputSection: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
    marginTop: 12,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#FFFFFF',
    color: '#1F2937',
  },
  notesInput: {
    height: 80,
    textAlignVertical: 'top',
  },
  typeSelector: {
    flexDirection: 'row',
    gap: 12,
  },
  typeButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
  },
  typeButtonActive: {
    backgroundColor: '#FF6B35',
    borderColor: '#FF6B35',
  },
  typeButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
  },
  typeButtonTextActive: {
    color: '#FFFFFF',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6B7280',
  },
  addButton: {
    flex: 2,
    borderRadius: 12,
    overflow: 'hidden',
  },
  addButtonGradient: {
    paddingVertical: 14,
    alignItems: 'center',
  },
  addButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});