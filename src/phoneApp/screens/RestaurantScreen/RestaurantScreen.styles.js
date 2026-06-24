import { StyleSheet, Dimensions } from 'react-native';
import { Colors } from '../../constants/colors';
import { FontSizes, FontWeights } from '../../constants/typography';

const { width } = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  coverImage: {
    width: '100%',
    height: 250,
  },
  backButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    backgroundColor: Colors.white,
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  restaurantInfoContainer: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: Colors.inputBackground,
  },
  restaurantName: {
    fontSize: FontSizes.title,
    fontWeight: FontWeights.bold,
    color: Colors.textDark,
    marginBottom: 8,
  },
  metaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  metaText: {
    fontSize: FontSizes.small,
    color: Colors.textSecondary,
    marginRight: 10,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: FontSizes.small,
    color: Colors.textSecondary,
    marginLeft: 4,
  },
  categoryBar: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  categoryTab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    backgroundColor: Colors.inputBackground,
  },
  activeCategoryTab: {
    backgroundColor: Colors.primary,
  },
  categoryTabText: {
    fontSize: FontSizes.small,
    fontWeight: FontWeights.semiBold,
    color: Colors.textSecondary,
  },
  activeCategoryTabText: {
    color: Colors.white,
  },
  productList: {
    paddingHorizontal: 20,
    paddingBottom: 100, // Space for floating button
  },
  productItem: {
    flexDirection: 'row',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: Colors.inputBackground,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  productInfo: {
    flex: 1,
    paddingRight: 15,
  },
  productName: {
    fontSize: FontSizes.body,
    fontWeight: FontWeights.semiBold,
    color: Colors.textDark,
    marginBottom: 4,
  },
  productDescription: {
    fontSize: FontSizes.small,
    color: Colors.textSecondary,
    marginBottom: 8,
  },
  productPrice: {
    fontSize: FontSizes.body,
    fontWeight: FontWeights.bold,
    color: Colors.primary,
  },
  productImage: {
    width: 90,
    height: 90,
    borderRadius: 12,
  },
  addButton: {
    backgroundColor: Colors.primary,
    borderRadius: 20,
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    bottom: -10,
    right: -10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
  },
  imageContainer: {
    position: 'relative',
    width: 90,
    height: 90,
  },
  floatingButtonContainer: {
    position: 'absolute',
    bottom: 30,
    left: 20,
    right: 20,
  },
  floatingButton: {
    backgroundColor: Colors.floatingButton || '#1a1a1a',
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },
  floatingButtonText: {
    color: Colors.white,
    fontSize: FontSizes.body,
    fontWeight: FontWeights.semiBold,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  }
});
