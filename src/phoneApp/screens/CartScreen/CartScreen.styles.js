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
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.inputBackground,
  },
  backButton: {
    padding: 4,
  },
  ordersButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: FontSizes.large,
    fontWeight: FontWeights.bold,
    color: colors.textDark,
  },
  emptyContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  title: {
    fontSize: FontSizes.title,
    fontWeight: FontWeights.bold,
    color: colors.textDark,
    marginTop: 16,
  },
  subtitle: {
    fontSize: FontSizes.body,
    color: colors.textSecondary,
    marginTop: 8,
  },
  listContent: {
    padding: 20,
  },
});
