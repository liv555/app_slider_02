import { StyleSheet } from 'react-native';

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAEEDA',
  },
  scrollViewContent: {
    flexGrow: 1,
    justifyContent: 'space-between',
  },
});

export const headerStyles = StyleSheet.create({
  header: {
    backgroundColor: '#854F0B',
    paddingVertical: 20,
    paddingHorizontal: 15,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 2,
    borderBottomColor: '#633806',
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FAEEDA',
    textAlign: 'center',
  },
});

export const footerStyles = StyleSheet.create({
  footer: {
    backgroundColor: '#854F0B',
    paddingVertical: 15,
    paddingHorizontal: 15,
    alignItems: 'center',
    justifyContent: 'center',
    borderTopWidth: 2,
    borderTopColor: '#633806',
  },
  footerText: {
    fontSize: 12,
    color: '#FAEEDA',
    textAlign: 'center',
  },
});

export const contentStyles = StyleSheet.create({
  content: {
    padding: 20,
    paddingBottom: 20,
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 25,
    color: '#412402',
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#EF9F27',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 14,
    fontSize: 16,
    color: '#412402',
    marginBottom: 15,
  },
  textArea: {
    minHeight: 90,
    textAlignVertical: 'top',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    color: '#633806',
  },
  pickerContainer: {
    borderWidth: 2,
    borderColor: '#EF9F27',
    borderRadius: 8,
    marginBottom: 15,
    backgroundColor: '#fff',
    overflow: 'hidden',
  },
  picker: {
    height: 50,
    color: '#412402',
  },
  select: {
    borderWidth: 2,
    borderColor: '#EF9F27',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 12,
    marginBottom: 15,
    fontSize: 16,
    backgroundColor: '#fff',
    color: '#412402',
    height: 50,
  },
  starContainer: {
    alignItems: 'center',
    marginVertical: 15,
  },
  starIcon: {
    fontSize: 80,
  },
  notaLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
    color: '#633806',
  },
  slider: {
    height: 40,
    marginBottom: 20,
  },
  botaoAvaliar: {
    backgroundColor: '#D85A30',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 25,
  },
  botaoTexto: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  historicoContainer: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 15,
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#FAC775',
  },
  historicoTitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#412402',
  },
  avaliacaoItem: {
    backgroundColor: '#FAEEDA',
    padding: 12,
    borderRadius: 6,
    marginBottom: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#D85A30',
  },
  avaliacaoTexto: {
    fontSize: 14,
    color: '#633806',
    marginBottom: 5,
  },
});
