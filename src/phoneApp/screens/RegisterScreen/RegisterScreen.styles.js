import { StyleSheet } from 'react-native';
import { Colors } from '../../constants/colors';
import { FontSizes, FontWeights } from '../../constants/typography';

export const registerStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: 24,
    paddingTop: 16,
  },
  logo: {
    width: 140,
    height: 40,
  },
  switchPageBtn: {
    padding: 8,
  },
  switchPageText: {
    color: Colors.textSecondary,
    fontSize: FontSizes.small,
    fontWeight: FontWeights.semiBold,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 40,
  },
  title: {
    textAlign: 'center',
    marginBottom: 30,
    color: Colors.primary,
    fontSize: FontSizes.title,
    fontWeight: FontWeights.extraBold,
    letterSpacing: -0.5,
  },
  roleToggleContainer: {
    flexDirection: 'row',
    backgroundColor: Colors.inputBackground,
    borderRadius: 12,
    padding: 4,
    marginBottom: 24,
  },
  roleToggleButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 8,
  },
  roleToggleActive: {
    backgroundColor: Colors.white,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  roleToggleText: {
    fontSize: FontSizes.medium,
    fontWeight: FontWeights.semiBold,
    color: Colors.textSecondary,
  },
  roleToggleTextActive: {
    color: Colors.primary,
  },
  errorText: {
    color: '#ff4d4f',
    fontSize: FontSizes.small,
    fontWeight: FontWeights.semiBold,
    marginBottom: 16,
    textAlign: 'center',
  },
  fieldErrorText: {
    color: '#ff4d4f',
    fontSize: 12,
    marginTop: -14,
    marginBottom: 14,
  },
  coordinateRow: {
    flexDirection: 'row',
    gap: 12,
  },
  coordinateField: {
    flex: 1,
  },
  imagePickerContainer: {
    marginBottom: 20,
  },
  imagePickerLabel: {
    fontSize: FontSizes.medium,
    fontWeight: FontWeights.semiBold,
    color: Colors.textDark,
    marginBottom: 8,
  },
  imagePickerButton: {
    backgroundColor: Colors.inputBackground,
    borderWidth: 1,
    borderColor: Colors.inputBorder,
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
  },
  imagePickerButtonText: {
    color: Colors.textSecondary,
    fontSize: FontSizes.body,
  },
  imagePreviewContainer: {
    alignItems: 'center',
    marginTop: 12,
  },
  imagePreview: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: Colors.primary,
  },
});
