"use client";

import { Eye, PenLine, FileText } from "lucide-react";

interface ContractCardProps {
  title?: string;
  subtitle?: string;
  fileName?: string;
  contractNo?: string;
  purchaseAmount?: string;
  riskLevel?: string;
  expectedReturn?: string;
  onPreview?: () => void;
  onSign?: () => void;
}

export default function ContractCard({
  title = "资管产品合同",
  subtitle = "华创证券创金宝/贵和系列集合资产管理计划",
  fileName = "华创证券创金宝/贵和系列集合资产管理计划合同.pdf",
  contractNo = "CJB-GH01",
  purchaseAmount = "5000万元",
  riskLevel = "R2",
  expectedReturn = "3.0%-3.5%",
  onPreview,
  onSign,
}: ContractCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 w-80 flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
          <FileText className="w-5 h-5 text-blue-400" />
        </div>
        <div className="flex flex-col">
          <span className="text-base font-semibold text-gray-900">{title}</span>
          <span className="text-sm text-gray-400 leading-snug mt-0.5">{subtitle}</span>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-100" />

      {/* PDF File Row */}
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 w-9 h-9 bg-red-500 rounded-lg flex items-center justify-center">
          <span className="text-white text-xs font-bold">PDF</span>
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-medium text-gray-800 leading-snug">{fileName}</span>
          <span className="text-xs text-gray-400 mt-0.5">合同编号 {contractNo}</span>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-100" />

      {/* Stats Row */}
      <div className="flex items-start gap-2">
        <div className="flex-1">
          <div className="text-xs text-gray-400 mb-1">认购金额</div>
          <div className="text-base font-semibold text-gray-900">{purchaseAmount}</div>
        </div>
        <div className="flex-1">
          <div className="text-xs text-gray-400 mb-1">风险等级</div>
          <div className="text-base font-semibold text-gray-900">{riskLevel}</div>
        </div>
        <div className="flex-1">
          <div className="text-xs text-gray-400 mb-1">预期收益</div>
          <div className="text-base font-semibold text-orange-500">{expectedReturn}</div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 mt-1">
        <button
          onClick={onPreview}
          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
        >
          <Eye className="w-4 h-4" />
          预览合同
        </button>
        <button
          onClick={onSign}
          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-blue-500 text-sm font-medium text-white hover:bg-blue-600 transition-colors"
        >
          <PenLine className="w-4 h-4" />
          签署合同
        </button>
      </div>
    </div>
  );
}
