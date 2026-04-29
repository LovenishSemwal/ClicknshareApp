import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import MainLayout from '../navigation/MainLayout';

const { width } = Dimensions.get('window');

const PrivacyScreen = () => {
  return (
    <MainLayout>
      <LinearGradient
        colors={['#FFF7F0', '#FFE8D1', '#FFFFFF']}
        style={{ flex: 1 }}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.container}
        >

          {/* ===== HEADER ===== */}
          <View style={styles.headerContainer}>
            <View style={styles.iconContainer}>
              <Text style={styles.iconText}>🔒</Text>
            </View>
            <Text style={styles.title}>
              Privacy & Data Protection
            </Text>
            <Text style={styles.subtitle}>
              Your trust is our foundation. Every decision we make prioritizes
              your family's privacy and security.
            </Text>
          </View>

          {/* ===== TRUST STATEMENT ===== */}
          <View style={styles.trustCard}>
            <View style={styles.trustHeader}>
              <View style={styles.trustBadge}>
                <Text style={styles.trustBadgeText}>YOUR GUARANTEE</Text>
              </View>
            </View>
            <Text style={styles.trustTitle}>
              Complete Control Over Your Data
            </Text>
            <Text style={styles.trustDescription}>
              We use facial recognition solely to help you discover photos of
              your child. Your biometric data remains yours—never sold, never
              shared, and deletable at any time.
            </Text>
          </View>

          {/* ===== DATA PRINCIPLES ===== */}
          <Text style={styles.sectionHeader}>
            Our Privacy Principles
          </Text>

          <View style={styles.principlesContainer}>
            <View style={styles.principleItem}>
              <View style={styles.principleIcon}>
                <Text style={styles.principleIconText}>🎯</Text>
              </View>
              <View style={styles.principleContent}>
                <Text style={styles.principleTitle}>Purpose-Limited</Text>
                <Text style={styles.principleText}>
                  Used exclusively for matching your child's photos from events
                </Text>
              </View>
            </View>

            <View style={styles.principleItem}>
              <View style={styles.principleIcon}>
                <Text style={styles.principleIconText}>🔐</Text>
              </View>
              <View style={styles.principleContent}>
                <Text style={styles.principleTitle}>End-to-End Encrypted</Text>
                <Text style={styles.principleText}>
                  Military-grade encryption protects your data at rest and in transit
                </Text>
              </View>
            </View>

            <View style={styles.principleItem}>
              <View style={styles.principleIcon}>
                <Text style={styles.principleIconText}>🚫</Text>
              </View>
              <View style={styles.principleContent}>
                <Text style={styles.principleTitle}>Zero Third-Party Access</Text>
                <Text style={styles.principleText}>
                  Your facial data is never shared, sold, or accessible to anyone
                </Text>
              </View>
            </View>

            <View style={styles.principleItem}>
              <View style={styles.principleIcon}>
                <Text style={styles.principleIconText}>⏱️</Text>
              </View>
              <View style={styles.principleContent}>
                <Text style={styles.principleTitle}>Auto-Expiration</Text>
                <Text style={styles.principleText}>
                  Inactive facial data is automatically purged from our systems
                </Text>
              </View>
            </View>

            <View style={styles.principleItem}>
              <View style={styles.principleIcon}>
                <Text style={styles.principleIconText}>✓</Text>
              </View>
              <View style={styles.principleContent}>
                <Text style={styles.principleTitle}>Instant Deletion</Text>
                <Text style={styles.principleText}>
                  Remove all facial recognition data permanently, anytime
                </Text>
              </View>
            </View>
          </View>

          {/* ===== COMPLIANCE BADGES ===== */}
          <View style={styles.complianceContainer}>
            <View style={styles.complianceBadge}>
              <Text style={styles.complianceText}>GDPR Compliant</Text>
            </View>
            <View style={styles.complianceBadge}>
              <Text style={styles.complianceText}>CCPA Compliant</Text>
            </View>
            <View style={styles.complianceBadge}>
              <Text style={styles.complianceText}>SOC 2 Certified</Text>
            </View>
          </View>

          {/* ===== DELETE SECTION ===== */}
          <View style={styles.deleteSection}>
            <View style={styles.deleteHeader}>
              <Text style={styles.deleteTitle}>
                Data Deletion
              </Text>
              <Text style={styles.deleteSubtitle}>
                Exercise your right to be forgotten
              </Text>
            </View>

            <View style={styles.warningBox}>
              <Text style={styles.warningIcon}>⚠️</Text>
              <View style={styles.warningContent}>
                <Text style={styles.warningTitle}>Before You Delete</Text>
                <Text style={styles.warningText}>
                  Removing facial data will prevent automatic photo matching for this account. You can re-enroll at any time, but previous matches won't be restored.
                </Text>
              </View>
            </View>

            <TouchableOpacity
              activeOpacity={0.85}
              style={styles.deleteButton}
            >
              <Text style={styles.deleteButtonText}>
                Delete All Facial Data
              </Text>
            </TouchableOpacity>

            {/* <TouchableOpacity
              activeOpacity={0.85}
              style={styles.secondaryButton}
            >
              <Text style={styles.secondaryButtonText}>
                Download My Data First
              </Text>
            </TouchableOpacity> */}
          </View>

          {/* ===== FOOTER ===== */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              Questions about your privacy? Contact us at privacy@example.com
            </Text>
          </View>

        </ScrollView>
      </LinearGradient>
    </MainLayout>
  );
};

export default PrivacyScreen;

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 50,
  },

  headerContainer: {
    alignItems: 'center',
    marginBottom: 28,
    paddingTop: 10,
  },

  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(122, 58, 0, 0.08)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },

  iconText: {
    fontSize: 32,
  },

  title: {
    fontSize: 26,
    fontWeight: '900',
    color: '#7A3A00',
    marginBottom: 10,
    textAlign: 'center',
    letterSpacing: -0.5,
  },

  subtitle: {
    fontSize: 14,
    color: '#9C5A1A',
    textAlign: 'center',
    lineHeight: 21,
    paddingHorizontal: 10,
    opacity: 0.9,
  },

  trustCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    marginBottom: 32,
    borderWidth: 1,
    borderColor: 'rgba(122, 58, 0, 0.08)',
    shadowColor: '#7A3A00',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },

  trustHeader: {
    marginBottom: 14,
  },

  trustBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#FF6A00',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },

  trustBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1.2,
  },

  trustTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#2C2C2C',
    marginBottom: 12,
    letterSpacing: -0.3,
  },

  trustDescription: {
    fontSize: 14,
    color: '#5A5A5A',
    lineHeight: 22,
  },

  sectionHeader: {
    fontSize: 18,
    fontWeight: '800',
    color: '#7A3A00',
    marginBottom: 20,
    letterSpacing: -0.2,
  },

  principlesContainer: {
    marginBottom: 28,
  },

  principleItem: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(122, 58, 0, 0.06)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },

  principleIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 106, 0, 0.08)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },

  principleIconText: {
    fontSize: 20,
  },

  principleContent: {
    flex: 1,
    justifyContent: 'center',
  },

  principleTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#2C2C2C',
    marginBottom: 4,
  },

  principleText: {
    fontSize: 13,
    color: '#666666',
    lineHeight: 19,
  },

  complianceContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 32,
    flexWrap: 'wrap',
  },

  complianceBadge: {
    backgroundColor: 'rgba(122, 58, 0, 0.06)',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(122, 58, 0, 0.12)',
  },

  complianceText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#7A3A00',
    letterSpacing: 0.3,
  },

  deleteSection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    borderWidth: 1,
    borderColor: 'rgba(229, 57, 53, 0.15)',
    marginBottom: 24,
  },

  deleteHeader: {
    marginBottom: 18,
  },

  deleteTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#2C2C2C',
    marginBottom: 6,
    letterSpacing: -0.3,
  },

  deleteSubtitle: {
    fontSize: 13,
    color: '#666666',
  },

  warningBox: {
    flexDirection: 'row',
    backgroundColor: '#FFF9F5',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#FFE8D1',
  },

  warningIcon: {
    fontSize: 24,
    marginRight: 12,
  },

  warningContent: {
    flex: 1,
  },

  warningTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#7A3A00',
    marginBottom: 6,
  },

  warningText: {
    fontSize: 13,
    color: '#9C5A1A',
    lineHeight: 19,
  },

  deleteButton: {
    backgroundColor: '#E53935',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#E53935',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },

  deleteButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 0.3,
  },

//   secondaryButton: {
//     backgroundColor: 'transparent',
//     paddingVertical: 14,
//     borderRadius: 12,
//     alignItems: 'center',
//     borderWidth: 1.5,
//     borderColor: '#7A3A00',
//   },

//   secondaryButtonText: {
//     color: '#7A3A00',
//     fontSize: 14,
//     fontWeight: '700',
//     letterSpacing: 0.2,
//   },

  footer: {
    alignItems: 'center',
    paddingTop: 10,
  },

  footerText: {
    fontSize: 12,
    color: '#9C5A1A',
    textAlign: 'center',
    lineHeight: 18,
    opacity: 0.7,
  },
});