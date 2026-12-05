const format = 'Co-Libri-Chats';
const version = 1;

function cleanChats(chats) {
  if (!Array.isArray(chats) || !chats.length) throw new Error('Die Datei enthält keine Chats.');
  return chats.map(chat => {
    if (!chat || typeof chat.id !== 'string' || typeof chat.title !== 'string' || !chat.title.trim() || !Array.isArray(chat.messages)) {
      throw new Error('Ein Chat in der Austauschdatei ist ungültig.');
    }
    return {
      id: chat.id, title: chat.title,
      ...(chat.customTitle === true && { customTitle: true }),
      messages: chat.messages.map(message => {
        if (!message || !['user', 'assistant', 'event'].includes(message.role) || typeof message.text !== 'string') {
          throw new Error('Eine Nachricht in der Austauschdatei ist ungültig.');
        }
        return {
          role: message.role, text: message.text,
          ...(typeof message.file === 'string' && { file: message.file.split(/[\\/]/).at(-1) }),
          ...(message.truncated === true && { truncated: true }),
          ...(message.canceled === true && { canceled: true })
        };
      })
    };
  });
}

function encode(chats) {
  return JSON.stringify({ format, version, chats: cleanChats(chats) }, null, 2) + '\n';
}

function decode(content) {
  let payload;
  try { payload = JSON.parse(content.replace(/^\uFEFF/, '')); }
  catch { throw new Error('Diese Datei ist kein lesbarer Co-Libri-Chatexport.'); }
  if (payload?.format !== format || payload.version !== version) {
    throw new Error('Dieses Co-Libri-Austauschformat wird nicht unterstützt.');
  }
  return cleanChats(payload.chats);
}

module.exports = { encode, decode };
