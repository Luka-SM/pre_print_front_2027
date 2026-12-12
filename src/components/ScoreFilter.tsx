
import type { IconType } from "react-icons";

interface AreaProps {
    icon: IconType,
    bgColor: string,
    textColor: string,
    area: string,
    text: string,
}

interface ScoreFilterProps {
    areasList: AreaProps[],
    selectedArea: string,
    onSelectArea: (area: string) => void,
}

export default function ScoreFilter({
    areasList,
    selectedArea,
    onSelectArea
}: ScoreFilterProps) {

    return (
        <main className="bg-[#F8F9FB] w-full flex justify-start lg:justify-between pt-4 border-b border-gray-300 overflow-x-auto scrollbar-none">
    
            {areasList.map((area) => {
                const Icon = area.icon;
    
                const isSelected = selectedArea === area.area;
    
                return (
                    <section
                        key={area.area}
                        onClick={() => onSelectArea(area.area)}
                        className={`
                            flex shrink-0 lg:flex-1 gap-2 justify-center items-center
                            py-3 sm:py-4 px-3 sm:px-4 text-base sm:text-lg cursor-pointer transition-all
                            ${isSelected
                                ? "border-b-2 border-blue-600 bg-blue-50"
                                : "hover:bg-blue-100"
                            }
                        `}
                    >
                        <Icon style={{ color: area.textColor }} />
    
                        <h1 className={`text-gray-500 whitespace-nowrap ${isSelected ? "font-semibold" : ""}`}>
                            {area.area}
                        </h1>
                    </section>
                );
            })}
    
        </main>
    );
}
