import { Eye, PenLine, FileText } from "lucide-react";

export function ContractCard({
  props,
  emit,
}: {
  props: {
    title: string;
    subtitle: string;
    fileName: string;
    contractNo: string;
    purchaseAmount: string;
    riskLevel: string;
    expectedReturn: string;
  };
  emit: (event: string) => void;
}) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 w-80 flex flex-col gap-4">
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
          <FileText className="w-5 h-5 text-blue-400" />
        </div>
        <div className="flex flex-col">
          <span className="text-base font-semibold text-gray-900">{props.title}</span>
          <span className="text-sm text-gray-400 leading-snug mt-0.5">{props.subtitle}</span>
        </div>
      </div>
      <div className="border-t border-gray-100" />
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 w-9 h-9 bg-red-500 rounded-lg flex items-center justify-center">
          <span className="text-white text-xs font-bold">PDF</span>
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-medium text-gray-800 leading-snug">{props.fileName}</span>
          <span className="text-xs text-gray-400 mt-0.5">合同编号 {props.contractNo}</span>
        </div>
      </div>
      <div className="border-t border-gray-100" />
      <div className="flex items-start gap-2">
        <div className="flex-1">
          <div className="text-xs text-gray-400 mb-1">认购金额</div>
          <div className="text-base font-semibold text-gray-900">{props.purchaseAmount}</div>
        </div>
        <div className="flex-1">
          <div className="text-xs text-gray-400 mb-1">风险等级</div>
          <div className="text-base font-semibold text-gray-900">{props.riskLevel}</div>
        </div>
        <div className="flex-1">
          <div className="text-xs text-gray-400 mb-1">预期收益</div>
          <div className="text-base font-semibold text-orange-500">{props.expectedReturn}</div>
        </div>
      </div>
      <div className="flex gap-3">
        <button
          onClick={() => emit("preview")}
          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
        >
          <Eye className="w-4 h-4" />
          预览合同
        </button>
        <button
          onClick={() => emit("sign")}
          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-blue-500 text-sm font-medium text-white hover:bg-blue-600 transition-colors"
        >
          <PenLine className="w-4 h-4" />
          签署合同
        </button>
      </div>
    </div>
  );
}
