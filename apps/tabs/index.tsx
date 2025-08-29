import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ShoppingCart, Users, DollarSign } from 'lucide-react-native';
import { useShopping } from '@/hooks/shopping-store';
import CartItemCard from '@/components/CartItemCard';

export default function HomeScreen() {
  const { cartItems, additionalPayments, getTotalAmount, getTotalItems } = useShopping();

  const formatPrice = (price: number) => {
    return `${price.toLocaleString('vi-VN')}đ`;
  };

  const cartTotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  const paymentsTotal = additionalPayments.reduce((total, payment) => total + payment.amount, 0);

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#FF6B35', '#F7931E']}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Giỏ hàng của bạn</Text>
        <Text style={styles.headerSubtitle}>Quản lý đơn hàng thực phẩm</Text>
      </LinearGradient>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <View style={styles.statIcon}>
            <ShoppingCart size={24} color="#FF6B35" />
          </View>
          <View style={styles.statInfo}>
            <Text style={styles.statValue}>{getTotalItems()}</Text>
            <Text style={styles.statLabel}>Món ăn</Text>
          </View>
        </View>

        <View style={styles.statCard}>
          <View style={styles.statIcon}>
            <Users size={24} color="#10B981" />
          </View>
          <View style={styles.statInfo}>
            <Text style={styles.statValue}>{cartItems.length + additionalPayments.length}</Text>
            <Text style={styles.statLabel}>Đơn hàng</Text>
          </View>
        </View>

        <View style={styles.statCard}>
          <View style={styles.statIcon}>
            <DollarSign size={24} color="#8B5CF6" />
          </View>
          <View style={styles.statInfo}>
            <Text style={styles.statValue}>{formatPrice(getTotalAmount())}</Text>
            <Text style={styles.statLabel}>Tổng tiền</Text>
          </View>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {cartItems.length === 0 && additionalPayments.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>🛒</Text>
            <Text style={styles.emptyTitle}>Giỏ hàng trống</Text>
            <Text style={styles.emptySubtitle}>
              Hãy thêm món ăn hoặc đồ uống từ các tab khác
            </Text>
          </View>
        ) : (
          <>
            {cartItems.length > 0 && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Món ăn & Đồ uống ({cartItems.length})</Text>
                {cartItems.map((item) => (
                  <CartItemCard key={item.id} item={item} />
                ))}
                <View style={styles.subtotalCard}>
                  <Text style={styles.subtotalLabel}>Tổng tiền món ăn:</Text>
                  <Text style={styles.subtotalValue}>{formatPrice(cartTotal)}</Text>
                </View>
              </View>
            )}

            {additionalPayments.length > 0 && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Thanh toán thêm ({additionalPayments.length})</Text>
                {additionalPayments.map((payment) => (
                  <View key={payment.id} style={styles.paymentCard}>
                    <LinearGradient
                      colors={['#FFFFFF', '#F8F9FA']}
                      style={styles.paymentGradient}
                    >
                      <View style={styles.paymentInfo}>
                        <Text style={styles.paymentName}>{payment.buyerName}</Text>
                        <Text style={styles.paymentDescription}>{payment.description}</Text>
                      </View>
                      <Text style={styles.paymentAmount}>{formatPrice(payment.amount)}</Text>
                    </LinearGradient>
                  </View>
                ))}
                <View style={styles.subtotalCard}>
                  <Text style={styles.subtotalLabel}>Tổng thanh toán thêm:</Text>
                  <Text style={styles.subtotalValue}>{formatPrice(paymentsTotal)}</Text>
                </View>
              </View>
            )}

            <View style={styles.totalCard}>
              <LinearGradient
                colors={['#FF6B35', '#F7931E']}
                style={styles.totalGradient}
              >
                <Text style={styles.totalLabel}>TỔNG CỘNG</Text>
                <Text style={styles.totalValue}>{formatPrice(getTotalAmount())}</Text>
              </LinearGradient>
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 24,
    paddingTop: 40,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  statIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  statInfo: {
    flex: 1,
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  content: {
    flex: 1,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
    paddingHorizontal: 40,
  },
  emptyEmoji: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 24,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
    marginHorizontal: 16,
    marginBottom: 12,
  },
  subtotalCard: {
    marginHorizontal: 16,
    marginTop: 8,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  subtotalLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
  },
  subtotalValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FF6B35',
  },
  paymentCard: {
    marginHorizontal: 16,
    marginVertical: 6,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  paymentGradient: {
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  paymentInfo: {
    flex: 1,
  },
  paymentName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  paymentDescription: {
    fontSize: 14,
    color: '#6B7280',
  },
  paymentAmount: {
    fontSize: 18,
    fontWeight: '700',
    color: '#8B5CF6',
  },
  totalCard: {
    marginHorizontal: 16,
    marginVertical: 16,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  totalGradient: {
    padding: 24,
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 8,
    letterSpacing: 1,
  },
  totalValue: {
    fontSize: 32,
    fontWeight: '800',
    color: '#FFFFFF',
  },
});