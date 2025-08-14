import React, { useState } from "react";
import axios from "axios";

const ProposalForm = () => {
  const [category, setCategory] = useState("");
  const [grants, setGrants] = useState([]);
  const [selectedGrant, setSelectedGrant] = useState(null);
  const [organization, setOrganization] = useState("");
  const [mission, setMission] = useState("");
  const [goal, setGoal] = useState("");
  const [proposal, setProposal] = useState("");
  const [loading, setLoading] = useState(false);
  const [findingGrants, setFindingGrants] = useState(false);
  const [error, setError] = useState("");

  const handleFindGrants = async () => {
    if (!category) {
      setError("Please select a category.");
      return;
    }

    setFindingGrants(true);
    setError("");
    try {
      const res = await axios.post("https://grantgen-api.onrender.com/api/grants", { category });
      setGrants(res.data.results);
      setSelectedGrant(null);
      setProposal("");
      setOrganization("");
      setMission("");
      setGoal("");
    } catch (err) {
      setError("Failed to fetch grants. Please try again.");
    } finally {
      setFindingGrants(false);
    }
  };

  const handleGenerateProposal = async () => {
    if (!selectedGrant || !organization.trim() || !mission.trim() || !goal.trim()) {
      setError("Please fill in all required fields.");
      return;
    }

    setLoading(true);
    setError("");
    try {
      const res = await axios.post("https://grantgen-api.onrender.com/api/generate-proposal", {
        organization: organization,
        mission: mission,
        goal: goal,
        amount: selectedGrant.amount
      });

      setProposal(res.data.proposal);
    } catch (err) {
      console.error('Proposal generation error:', err);
      setError("Failed to generate proposal. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(proposal);
      // Show a temporary success message
      const button = document.querySelector('[data-copy-btn]');
      if (button) {
        const originalText = button.innerHTML;
        button.innerHTML = `
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
          </svg>
          <span>Copied!</span>
        `;
        setTimeout(() => {
          button.innerHTML = originalText;
        }, 2000);
      }
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const downloadProposal = () => {
    const element = document.createElement('a');
    const file = new Blob([proposal], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `${selectedGrant?.title || 'proposal'}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }
      `}</style>
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent mb-4">
          Grant Proposal Generator
        </h2>
        <p className="text-gray-600 text-lg">
          Find relevant grants and generate compelling proposals with AI assistance
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
        <div className="space-y-8">
          <div>
            <label htmlFor="category" className="block text-sm font-semibold text-gray-700 mb-3">
              Choose a Grant Category
            </label>
            <div className="flex flex-col sm:flex-row gap-4">
              <select
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors duration-200"
              >
                <option value="">-- Choose Category --</option>
                <option value="Education">Education</option>
                <option value="Tech">Tech</option>
                <option value="Agriculture">Agriculture</option>
                <option value="Health">Health</option>
                <option value="Creative">Creative</option>
              </select>
              <button
                onClick={handleFindGrants}
                disabled={findingGrants}
                className="px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transform hover:scale-105 disabled:transform-none disabled:hover:scale-100 transition-all duration-200"
              >
                {findingGrants ? (
                  <div className="flex items-center space-x-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    <span>Finding...</span>
                  </div>
                ) : (
                  "Find Grants"
                )}
              </button>
            </div>
          </div>

          {grants.length > 0 && !selectedGrant && (
            <div>
              <h3 className="text-lg font-semibold mb-4 text-gray-800">Available Grants</h3>
              <div className="space-y-3 max-h-80 overflow-y-auto">
                {grants.map((grant) => (
                  <div
                    key={grant.id}
                    onClick={() => setSelectedGrant(grant)}
                    className="p-6 border-2 rounded-xl cursor-pointer transition-all duration-200 hover:bg-gray-50 border-gray-200 hover:border-orange-300"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold text-lg text-gray-900">{grant.title}</h4>
                      <div className="text-right">
                        <span className="text-2xl font-bold text-green-600">{grant.amount}</span>
                        <p className="text-xs text-gray-500 mt-1">Deadline: {new Date(grant.deadline).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <p className="text-gray-600 leading-relaxed mb-3">{grant.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="inline-block bg-gray-100 text-gray-700 text-xs px-3 py-1 rounded-full font-medium">
                        {grant.category}
                      </span>
                      <span className="text-orange-600 text-sm font-medium">Click to select</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {selectedGrant && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-800">Selected Grant</h3>
                <button
                  onClick={() => setSelectedGrant(null)}
                  className="text-orange-600 hover:text-orange-700 text-sm font-medium flex items-center"
                >
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                  Change Grant
                </button>
              </div>
              <div className="p-6 bg-gradient-to-r from-orange-50 to-yellow-50 border-2 border-orange-400 rounded-xl shadow-md mb-6">
                <div className="flex justify-between items-start mb-3">
                  <h4 className="font-bold text-xl text-gray-900">{selectedGrant.title}</h4>
                  <div className="text-right">
                    <span className="text-3xl font-bold text-green-600">{selectedGrant.amount}</span>
                    <p className="text-sm text-gray-600 mt-1">Deadline: {new Date(selectedGrant.deadline).toLocaleDateString()}</p>
                  </div>
                </div>
                <p className="text-gray-700 leading-relaxed mb-4">{selectedGrant.description}</p>
                <div className="flex items-center justify-between">
                  <span className="inline-block bg-white text-gray-700 text-sm px-4 py-2 rounded-full font-medium shadow-sm">
                    {selectedGrant.category}
                  </span>
                  <div className="flex items-center text-orange-600">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="font-medium">Selected</span>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <label htmlFor="organization" className="block text-sm font-semibold text-gray-700 mb-2">
                    Organization Name *
                  </label>
                  <input
                    id="organization"
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors duration-200"
                    placeholder="Enter your organization name"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="mission" className="block text-sm font-semibold text-gray-700 mb-2">
                    Organization Mission *
                  </label>
                  <textarea
                    id="mission"
                    rows="4"
                    value={mission}
                    onChange={(e) => setMission(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors duration-200 resize-none"
                    placeholder="Describe your organization's mission and purpose..."
                    required
                  />
                </div>

                <div>
                  <label htmlFor="goal" className="block text-sm font-semibold text-gray-700 mb-2">
                    Goal of This Grant *
                  </label>
                  <textarea
                    id="goal"
                    rows="5"
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors duration-200 resize-none"
                    placeholder="What specific goals do you want to achieve with this grant funding? How will you use the money?"
                    required
                  />
                </div>

                <button
                  onClick={handleGenerateProposal}
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 disabled:transform-none disabled:hover:scale-100 transition-all duration-200 text-lg"
                >
                  {loading ? (
                    <div className="flex items-center justify-center space-x-2">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      <span>Generating Proposal...</span>
                    </div>
                  ) : (
                    `Generate Proposal for ${selectedGrant.amount}`
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-8">
          <div className="flex items-center">
            <svg className="w-5 h-5 text-red-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-red-700 font-medium">{error}</p>
          </div>
        </div>
      )}

      {proposal && (
        <div className="animate-fadeIn">
          {/* Success Message */}
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
            <div className="flex items-center">
              <svg className="w-6 h-6 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <h4 className="text-green-800 font-semibold">Proposal Generated Successfully!</h4>
                <p className="text-green-700 text-sm">Your grant proposal has been created. Review it below and make any necessary adjustments.</p>
              </div>
            </div>
          </div>

          {/* Generated Proposal */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
            <div className="bg-gradient-to-r from-green-500 to-blue-500 px-6 py-4">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
                <div>
                  <h3 className="text-xl font-bold text-white">Generated Proposal</h3>
                  <p className="text-green-100 text-sm">For {selectedGrant?.title} - {selectedGrant?.amount}</p>
                </div>
                <div className="flex space-x-3">
                  <button
                    onClick={copyToClipboard}
                    data-copy-btn
                    className="bg-white text-green-600 hover:text-green-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center space-x-2 shadow-sm hover:shadow-md"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                    <span>Copy</span>
                  </button>
                  <button
                    onClick={downloadProposal}
                    className="bg-white text-blue-600 hover:text-blue-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center space-x-2 shadow-sm hover:shadow-md"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <span>Download</span>
                  </button>
                </div>
              </div>
            </div>
            
            <div className="p-6">
              <div className="prose max-w-none">
                <pre className="whitespace-pre-wrap text-gray-700 leading-relaxed font-sans text-sm bg-gray-50 p-4 rounded-lg border">
                  {proposal}
                </pre>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProposalForm;