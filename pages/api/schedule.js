export default function handler(req, res){
  // Simulated schedule queue
  const now = new Date()
  const queue = [
    { when: new Date(now.getTime()+3600*1000).toLocaleString(), title: 'Post: AI in healthcare' },
    { when: new Date(now.getTime()+3600*1000*5).toLocaleString(), title: 'Post: Remote work productivity' },
  ]
  res.status(200).json({ queue })
}
