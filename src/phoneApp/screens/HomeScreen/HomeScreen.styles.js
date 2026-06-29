import { StyleSheet } from 'react-native';
import { FontSizes, FontWeights } from '../../constants/typography';

export const createHomeStyles = (colors) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  scrollContent: {
    paddingBottom: 100, // Space for floating bottom bar
  },

  // ── Header ──
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationText: {
    fontSize: FontSizes.medium,
    fontWeight: FontWeights.semiBold,
    color: colors.textDark,
    marginLeft: 6,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.searchBackground,
  },

  // ── Categories ──
  categoriesSection: {
    marginTop: 12,
    marginBottom: 8,
  },

  // ── Restaurant Section ──
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginTop: 20,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: FontWeights.extraBold,
    color: colors.textDark,
  },
  seeAllText: {
    fontSize: FontSizes.medium,
    fontWeight: FontWeights.semiBold,
    color: colors.primary,
  },
  restaurantList: {
    paddingHorizontal: 16,
    gap: 14,
  },

  // ── Floating Bottom Bar ──
  floatingBar: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  cartButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.floatingButton,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },

  // ── Loading / Error / Empty States ──
  centeredState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  stateText: {
    fontSize: FontSizes.body,
    color: colors.textSecondary,
    marginTop: 12,
  },
  stateEmoji: {
    fontSize: 48,
  },
  
  // ── Search Results ──
  searchResultsContainer: {
    marginTop: 16,
  },
  searchResultsTitle: {
    fontSize: 16,
    fontWeight: FontWeights.semiBold,
    color: colors.textSecondary,
    marginBottom: 16,
    paddingHorizontal: 16,
  },
  searchSection: {
    marginBottom: 24,
  },
  searchSectionTitle: {
    fontSize: 18,
    fontWeight: FontWeights.bold,
    color: colors.textDark,
    marginBottom: 12,
    paddingHorizontal: 16,
  },
  productItem: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    marginHorizontal: 16,
    borderWidth: 1,
    borderColor: '#f0f0f0',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  productInfo: {
    flex: 1,
    marginRight: 12,
  },
  productName: {
    fontSize: 16,
    fontWeight: FontWeights.bold,
    color: colors.textDark,
    marginBottom: 4,
  },
  productDescription: {
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: 6,
  },
  productPrice: {
    fontSize: 14,
    fontWeight: FontWeights.semiBold,
    color: colors.primary,
  },
  productImage: {
    width: 70,
    height: 70,
    borderRadius: 8,
    backgroundColor: '#f5f5f5',
  },
  productAddButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 12,
  },
});
