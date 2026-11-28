import { useState, useEffect } from 'react';
import { Users } from 'lucide-react';
import { toast } from 'sonner';
import api from '@/services/api';

export default function CandidatesPage() {
  const [elections, setElections] = useState([]);
  const [parties, setParties] = useState([]);
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [electionId, setElectionId] = useState('');
  const [partyId, setPartyId] = useState('');
  const [name, setName] = useState('');
  const [position, setPosition] = useState('GOVERNOR');
  const [busy, setBusy] = useState(false);

  // 1. Load Elections and Parties on mount
  useEffect(() => {
    async function init() {
      try {
        const elRes = await api.get('/elections');
        // Safely extract array
        const elData = Array.isArray(elRes.data) ? elRes.data : (elRes.data.elections || []);
        setElections(elData);

        const pRes = await api.get('/parties');
        // Safely extract array
        const pData = Array.isArray(pRes.data) ? pRes.data : (pRes.data.parties || []);
        setParties(pData);
      } catch (err) {
        setError('Failed to load elections or parties');
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    init();
  }, []);

  // 2. Load Candidates when an Election is selected
  useEffect(() => {
    if (!electionId) { setCandidates([]); return; }
    async function loadCandidates() {
      try {
        const res = await api.get('/candidates', { params: { election: electionId } });
        const cData = Array.isArray(res.data) ? res.data : (res.data.candidates || []);
        setCandidates(cData);
      } catch (err) {
        console.error('Failed to load candidates', err);
      }
    }
    loadCandidates();
  }, [electionId]);

  async function handleCreate(e) {
    e.preventDefault();
    setBusy(true);
    try {
      await api.post('/candidates', { 
        election: electionId, 
        party: partyId, 
        name, 
        position 
      });
      toast.success('Candidate added successfully');
      setName(''); 
      setPartyId('');
      
      // Refresh candidates list
      const res = await api.get('/candidates', { params: { election: electionId } });
      const cData = Array.isArray(res.data) ? res.data : (res.data.candidates || []);
      setCandidates(cData);
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to add candidate');
    } finally { 
      setBusy(false); 
    }
  }

  if (loading) return <div className="p-8 text-center text-slate-500">Loading...</div>;
  if (error) return <div className="p-8 text-center text-red-600">{error}</div>;

  return (
    <div className="mx-auto max-w-5xl space-y-4 p-4 sm:p-6">
      <h1 className="text-2xl font-bold text-slate-900">Candidates</h1>
      
      <div className="card p-4">
        <label className="label">Select Election to view/add candidates</label>
        <select className="input max-w-md" value={electionId} onChange={e => setElectionId(e.target.value)}>
          <option value="">Select election…</option>
          {elections.map(el => (
            <option key={el._id} value={el._id}>{el.title}</option>
          ))}
        </select>
      </div>

      {electionId && (
        <>
          <form onSubmit={handleCreate} className="card space-y-4 p-5">
            <h2 className="font-semibold">Add New Candidate</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="label">Political Party</label>
                <select required className="input" value={partyId} onChange={e => setPartyId(e.target.value)}>
                  <option value="">Select party…</option>
                  {parties.map(p => (
                    <option key={p._id} value={p._id}>{p.code} - {p.name}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="label">Position</label>
                <select required className="input" value={position} onChange={e => setPosition(e.target.value)}>
                  <option value="PRESIDENT">President</option>
                  <option value="GOVERNOR">Governor</option>
                  <option value="SENATOR">Senator</option>
                  <option value="HOUSE_OF_REPS">House of Reps</option>
                  <option value="STATE_ASSEMBLY">State Assembly</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="label">Candidate Name</label>
                <input required className="input" value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Bola Ahmed Tinubu" />
              </div>
            </div>
            <button type="submit" disabled={busy || !partyId} className="btn-primary">
              {busy ? 'Saving…' : 'Save Candidate'}
            </button>
          </form>

          <div className="card overflow-hidden">
            <div className="card-header">
              <h2 className="text-base font-semibold">Registered Candidates</h2>
              <span className="text-xs text-slate-500">{candidates.length} candidates</span>
            </div>
            {candidates.length === 0 ? (
              <div className="p-8 text-center text-sm text-slate-500">No candidates yet. Add one above.</div>
            ) : (
              <table className="w-full text-sm">
                <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                  <tr>
                    <th className="px-4 py-3 text-left font-medium">Candidate</th>
                    <th className="px-4 py-3 text-left font-medium">Position</th>
                    <th className="px-4 py-3 text-left font-medium">Party</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {candidates.map(c => (
                    <tr key={c._id}>
                      <td className="px-4 py-3 font-medium text-slate-900 flex items-center gap-2">
                        <Users className="h-4 w-4 text-slate-400" />
                        {c.name}
                      </td>
                      <td className="px-4 py-3 text-slate-600">
                        {c.position}
                      </td>
                      <td className="px-4 py-3 text-slate-600">
                        <span className="font-semibold">{c.party?.code || 'N/A'}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </>
      )}
    </div>
  );
}
