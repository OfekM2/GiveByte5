import { StyleSheet } from 'react-native';

export const loginStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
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
    color: '#666666',
    fontSize: 14,
    fontWeight: '600',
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
    color: '#00c2e8',
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
});
