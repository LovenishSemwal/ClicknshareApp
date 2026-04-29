import React from 'react'
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Dimensions,
  TouchableOpacity,
} from 'react-native'
import LinearGradient from 'react-native-linear-gradient'

const { width } = Dimensions.get('window')
const CARD_WIDTH = (width - 48) / 2

const FeeStatusScreen = () => {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* ===== SUMMARY CARDS ===== */}
      <View style={styles.cardGrid}>
        <LinearGradient
          colors={['#ff9a3c', '#ff7a00']}
          style={styles.summaryCard}
        >
          <Text style={styles.cardTitle}>Outstanding</Text>
          <Text style={styles.amount}>₹1,500</Text>
          <Text style={styles.cardSub}>Pending</Text>
          <Text style={styles.cardIcon}>💳</Text>
        </LinearGradient>

        <View style={[styles.summaryCard, styles.whiteCard]}>
          <Text style={styles.cardTitle}>Due Date</Text>
          <Text style={styles.date}>Feb 15</Text>
          <Text style={styles.cardSub}>Term 2</Text>
          <Text style={styles.greenIcon}>📅</Text>
        </View>

        <LinearGradient
          colors={['#34c38f', '#1faa74']}
          style={styles.summaryCard}
        >
          <Text style={styles.cardTitle}>Total Paid</Text>
          <Text style={styles.amount}>₹4,800</Text>
          <Text style={styles.cardSub}>This year</Text>
          <Text style={styles.cardIcon}>✅</Text>
        </LinearGradient>

        <View style={[styles.summaryCard, styles.whiteCard]}>
          <Text style={styles.cardTitle}>Receipts</Text>
          <Text style={styles.amountDark}>4</Text>
          <Text style={styles.cardSub}>Available</Text>
          <Text style={styles.greenIcon}>🧾</Text>
        </View>
      </View>

      {/* ===== PENDING PAYMENTS ===== */}
      <LinearGradient
        colors={['#fff7ec', '#ffffff']}
        style={styles.pendingContainer}
      >
        <Text style={styles.sectionTitle}>⚠️ Pending Payments</Text>

        <View style={styles.pendingCard}>
          <Text style={styles.termTitle}>Term 2 - 2025-26</Text>
          <Text style={styles.termSub}>Tuition Fee + Lab Fee</Text>

          <Text style={styles.dueDate}>⏰ Due: Feb 15, 2026</Text>

          <View style={styles.rowBetween}>
            <Text style={styles.pendingAmount}>₹1,500</Text>
            <View style={styles.pendingBadge}>
              <Text style={styles.pendingText}>Pending</Text>
            </View>
          </View>
        </View>
      </LinearGradient>

      {/* ===== PAYMENT HISTORY ===== */}
      <Text style={styles.sectionTitle}>Payment History</Text>

      {paymentHistory.map((item, index) => (
        <View key={index} style={styles.historyCard}>
          <View style={styles.rowBetween}>
            <View>
              <Text style={styles.termTitle}>
                ✅ {item.title}
              </Text>
              <Text style={styles.termSub}>{item.sub}</Text>
              <Text style={styles.paidDate}>{item.date}</Text>
            </View>

            <TouchableOpacity>
              <Text style={styles.downloadIcon}>📥</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.rowBetween}>
            <Text style={styles.historyAmount}>₹{item.amount}</Text>
            <View style={styles.paidBadge}>
              <Text style={styles.paidText}>Paid</Text>
            </View>
          </View>
        </View>
      ))}
    </ScrollView>
  )
}

export default FeeStatusScreen

/* ================= DUMMY DATA (API READY) ================= */

const paymentHistory = [
  {
    title: 'Term 1 - 2025-26',
    sub: 'Tuition Fee + Lab Fee',
    date: 'Paid: Oct 10, 2025  Ref: RCP-2025-1001',
    amount: '1,500',
  },
  {
    title: 'Annual Fee - 2025-26',
    sub: 'Annual Activities & Sports',
    date: 'Paid: Jul 28, 2025  Ref: RCP-2025-0892',
    amount: '500',
  },
  {
    title: 'Term 3 - 2024-25',
    sub: 'Tuition Fee + Lab Fee',
    date: 'Paid: Feb 12, 2025  Ref: RCP-2025-0456',
    amount: '1,400',
  },
  {
    title: 'Term 2 - 2024-25',
    sub: 'Tuition Fee + Lab Fee',
    date: 'Paid: Oct 14, 2024  Ref: RCP-2024-1102',
    amount: '1,400',
  },
]

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f8fb',
    padding: 16,
  },

  cardGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  summaryCard: {
    width: CARD_WIDTH,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    position: 'relative',
  },

  whiteCard: {
    backgroundColor: '#ffffff',
    elevation: 2,
  },

  cardTitle: {
    fontSize: 13,
    color: '#555',
    marginBottom: 6,
  },

  amount: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#ffffff',
  },

  amountDark: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#111',
  },

  date: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#111',
  },

  cardSub: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },

  cardIcon: {
    position: 'absolute',
    top: 12,
    right: 12,
    fontSize: 22,
  },

  greenIcon: {
    position: 'absolute',
    top: 12,
    right: 12,
    fontSize: 22,
  },

  pendingContainer: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#111',
  },

  pendingCard: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 16,
    elevation: 2,
  },

  termTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111',
  },

  termSub: {
    fontSize: 13,
    color: '#666',
    marginVertical: 4,
  },

  dueDate: {
    fontSize: 12,
    color: '#999',
    marginBottom: 10,
  },

  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  pendingAmount: {
    fontSize: 20,
    fontWeight: 'bold',
  },

  pendingBadge: {
    backgroundColor: '#fff2d8',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
  },

  pendingText: {
    color: '#ff8c00',
    fontSize: 12,
    fontWeight: '600',
  },

  historyCard: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    elevation: 2,
  },

  paidDate: {
    fontSize: 11,
    color: '#888',
    marginTop: 2,
  },

  historyAmount: {
    fontSize: 20,
    fontWeight: 'bold',
  },

  paidBadge: {
    backgroundColor: '#e6f8f1',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
  },

  paidText: {
    color: '#1faa74',
    fontSize: 12,
    fontWeight: '600',
  },

  downloadIcon: {
    fontSize: 22,
  },
})
