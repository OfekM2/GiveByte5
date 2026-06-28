import { StyleSheet } from 'react-native';
import { FontSizes, FontWeights } from '../../constants/typography';

export const createStyles = (colors) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: colors.background,
    borderBottomWidth: 1,
    borderBottomColor: colors.inputBorder,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  backButton: {
    padding: 6,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: FontWeights.bold,
    color: colors.textDark,
  },
  
  // List spacing
  listContainer: {
    paddingBottom: 24,
  },
  
  // Order Card
  orderCard: {
    backgroundColor: colors.searchBackground,
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 16,
    marginTop: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.inputBorder,
  },
  restaurantInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  restaurantImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.inputBorder,
    marginRight: 12,
  },
  restaurantName: {
    fontSize: 16,
    fontWeight: FontWeights.bold,
    color: colors.textDark,
    flex: 1,
  },
  orderDate: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  
  // Items section
  itemsSection: {
    paddingVertical: 12,
  },
  itemRow: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 4,
  },
  
  // Card Footer
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.inputBorder,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  priceLabel: {
    fontSize: 13,
    color: colors.textSecondary,
    marginRight: 4,
  },
  priceText: {
    fontSize: 16,
    fontWeight: FontWeights.bold,
    color: colors.primary,
  },
  
  // Status Badge
  badgeContainer: {
    backgroundColor: 'rgba(0, 194, 232, 0.1)', // brand opacity
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: FontWeights.bold,
    color: colors.primary,
    textTransform: 'uppercase',
    letterSpacing: 0.3,
  },
  
  // States
  centeredState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
    paddingTop: 80,
  },
  stateEmoji: {
    fontSize: 48,
    marginBottom: 16,
  },
  stateTitle: {
    fontSize: 18,
    fontWeight: FontWeights.bold,
    color: colors.textDark,
    marginBottom: 8,
    textAlign: 'center',
  },
  stateText: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});
