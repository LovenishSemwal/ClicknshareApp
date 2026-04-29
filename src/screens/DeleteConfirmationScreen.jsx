import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import MainLayout from '../navigation/MainLayout';

const { width } = Dimensions.get('window');

const DeleteConfirmationScreen = () => {
  return (
    <MainLayout>
      <LinearGradient
        colors={['#FFF7F0', '#FFE8D1', '#FFFFFF']}
        style={styles.container}
      >
        {/* ================= MAIN CARD ================= */}
        <View style={styles.card}>
          
          {/* Critical Action Badge */}
          <View style={styles.criticalBadge}>
            <Text style={styles.criticalBadgeText}>IRREVERSIBLE ACTION</Text>
          </View>

          {/* Warning Icon Container */}
          <View style={styles.iconContainer}>
            <View style={styles.iconOuterRing}>
              <View style={styles.iconInnerRing}>
                <Text style={styles.icon}>⚠️</Text>
              </View>
            </View>
          </View>

          {/* Title */}
          <Text style={styles.title}>
            Permanently Delete All Data?
          </Text>

          {/* Main Description */}
          <Text style={styles.description}>
            You are about to permanently erase all records from your account.
            This action will remove everything from our systems with no
            possibility of recovery.
          </Text>

          {/* What Will Be Deleted Section */}
          <View style={styles.deletionDetails}>
            <Text style={styles.detailsHeader}>What will be deleted:</Text>
            
            <View style={styles.detailItem}>
              <View style={styles.detailDot} />
              <Text style={styles.detailText}>All photos and videos</Text>
            </View>

            <View style={styles.detailItem}>
              <View style={styles.detailDot} />
              <Text style={styles.detailText}>Event history and moments</Text>
            </View>

            <View style={styles.detailItem}>
              <View style={styles.detailDot} />
              <Text style={styles.detailText}>Facial recognition data</Text>
            </View>

            <View style={styles.detailItem}>
              <View style={styles.detailDot} />
              <Text style={styles.detailText}>Account preferences and settings</Text>
            </View>
          </View>

          {/* Critical Warning Box */}
          <View style={styles.warningBox}>
            <Text style={styles.warningIcon}>🔒</Text>
            <View style={styles.warningContent}>
              <Text style={styles.warningTitle}>No Recovery Possible</Text>
              <Text style={styles.warningText}>
                Once confirmed, this data cannot be restored by you or our support team.
              </Text>
            </View>
          </View>

          {/* ================= ACTION BUTTONS ================= */}
          <View style={styles.buttonContainer}>
            {/* Primary: Cancel (Safe Action) */}
            <TouchableOpacity
              activeOpacity={0.85}
              style={styles.cancelButton}
            >
              <Text style={styles.cancelText}>
                Keep My Data
              </Text>
            </TouchableOpacity>

            {/* Secondary: Delete (Dangerous Action) */}
            <TouchableOpacity
              activeOpacity={0.85}
              style={styles.deleteButton}
            >
              <Text style={styles.deleteText}>
                Delete Permanently
              </Text>
            </TouchableOpacity>
          </View>

        </View>

        {/* Legal Compliance Footer */}
        <View style={styles.footer}>
          <View style={styles.complianceLine} />
          <Text style={styles.footerText}>
            This deletion request complies with GDPR, CCPA, and other data
            protection regulations. Processing typically completes within 30 days.
          </Text>
        </View>

      </LinearGradient>
    </MainLayout>
  );
};

export default DeleteConfirmationScreen;

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 28,
    borderWidth: 1,
    borderColor: 'rgba(229, 57, 53, 0.12)',
    shadowColor: '#E53935',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 24,
    elevation: 8,
  },

  criticalBadge: {
    alignSelf: 'center',
    backgroundColor: '#E53935',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 6,
    marginBottom: 20,
  },

  criticalBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1.5,
  },

  iconContainer: {
    alignSelf: 'center',
    marginBottom: 24,
  },

  iconOuterRing: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: 'rgba(229, 57, 53, 0.08)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  iconInnerRing: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(229, 57, 53, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  icon: {
    fontSize: 32,
  },

  title: {
    fontSize: 24,
    fontWeight: '900',
    color: '#2C2C2C',
    textAlign: 'center',
    marginBottom: 14,
    letterSpacing: -0.5,
  },

  description: {
    fontSize: 15,
    color: '#5A5A5A',
    textAlign: 'center',
    lineHeight: 23,
    marginBottom: 24,
  },

  deletionDetails: {
    backgroundColor: '#FFF9F5',
    borderRadius: 12,
    padding: 18,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#FFE8D1',
  },

  detailsHeader: {
    fontSize: 13,
    fontWeight: '700',
    color: '#7A3A00',
    marginBottom: 12,
    letterSpacing: 0.3,
  },

  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },

  detailDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#E53935',
    marginRight: 10,
  },

  detailText: {
    fontSize: 14,
    color: '#5A5A5A',
    flex: 1,
  },

  warningBox: {
    flexDirection: 'row',
    backgroundColor: '#FEF3F2',
    borderRadius: 12,
    padding: 16,
    marginBottom: 28,
    borderWidth: 1,
    borderColor: 'rgba(229, 57, 53, 0.2)',
  },

  warningIcon: {
    fontSize: 22,
    marginRight: 12,
    marginTop: 2,
  },

  warningContent: {
    flex: 1,
  },

  warningTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#7A1C1C',
    marginBottom: 4,
  },

  warningText: {
    fontSize: 13,
    color: '#8A3A3A',
    lineHeight: 19,
  },

  buttonContainer: {
    gap: 12,
  },

  cancelButton: {
    width: '100%',
    paddingVertical: 16,
    borderRadius: 12,
    backgroundColor: '#7A3A00',
    alignItems: 'center',
    shadowColor: '#7A3A00',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },

  cancelText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },

  deleteButton: {
    width: '100%',
    paddingVertical: 16,
    borderRadius: 12,
    backgroundColor: 'transparent',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E53935',
  },

  deleteText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#E53935',
    letterSpacing: 0.2,
  },

  footer: {
    marginTop: 28,
    alignItems: 'center',
  },

  complianceLine: {
    width: 60,
    height: 3,
    backgroundColor: 'rgba(122, 58, 0, 0.15)',
    borderRadius: 2,
    marginBottom: 14,
  },

  footerText: {
    fontSize: 12,
    color: '#9C5A1A',
    textAlign: 'center',
    lineHeight: 18,
    paddingHorizontal: 10,
    opacity: 0.8,
  },
});