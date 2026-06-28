import { StyleSheet } from 'react-native';
import { FontSizes, FontWeights } from '../../constants/typography';

export const createLoginStyles = (colors) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
    paddingHorizontal: 24,
    paddingTop: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
  },
  logo: {
    width: 140,
    height: 40,
  },
  switchPageBtn: {
    padding: 8,
  },
  switchPageText: {
    color: colors.textSecondary,
    fontSize: FontSizes.small,
    fontWeight: FontWeights.semiBold,
  },
  formContainer: {
    flex: 1,
    justifyContent: 'center',
    width: '100%',
    paddingBottom: 80,
  },
  title: {
    textAlign: 'center',
    marginBottom: 40,
    color: colors.primary,
    fontSize: FontSizes.title,
    fontWeight: FontWeights.extraBold,
    letterSpacing: -0.5,
  },
  errorText: {
    color: '#ff4d4f',
    fontSize: FontSizes.small,
    fontWeight: FontWeights.medium,
    marginBottom: 16,
    textAlign: 'center',
  },
});
