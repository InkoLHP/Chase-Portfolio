import {
  Expandable,
  ExpandableCard,
  ExpandableCardContent,
  ExpandableCardFooter,
  ExpandableCardHeader,
  ExpandableContent,
  ExpandableTrigger,
} from './ui/expandable'
import { ArrowDownRight, MapPin, X } from 'lucide-react'

const people = [
  {
    number: '01', name: 'Antony Davis', nickname: 'Tony', role: 'Amigo · mecânico de confiança',
    summary: 'Conhece cada ajuste do carro de Chase e esteve ao lado dele depois do acidente.',
    age: '26 anos', nationality: 'Estados Unidos', birthplace: 'Miami, Flórida', birthday: '1º de fevereiro de 1982',
    relationship: 'A amizade nasceu da paixão compartilhada por carros e se fortaleceu com anos de confiança. Chase leva o carro a Tony sem hesitar; Tony confia nele para levar à pista o que construiu na oficina.',
    image: '/templates/tony.png', accent: '#c96c38', tag: 'OFICINA / LEALDADE',
  },
  {
    number: '02', name: 'Amélia Braun', nickname: 'Amy', role: 'Amiga próxima · família escolhida',
    summary: 'Inteligente, curiosa e competitiva; costuma ser a voz sensata entre Chase e Tony.',
    age: '25 anos', nationality: 'Estados Unidos / Alemanha', birthplace: 'Munique, Alemanha', birthday: '13 de novembro de 1982',
    relationship: 'Amy considera Chase e Tony praticamente irmãos. Ela implica com os dois, mas também os defende e permanece leal quando alguém de fora os critica.',
    image: '/templates/amelia.png', accent: '#a65de0', tag: 'AMIZADE / CÚMPLICES',
  },
  {
    number: '03', name: 'Madison Prescott', nickname: 'Madie', role: 'Ex-relacionamento · rivais na Trench',
    summary: 'Uma história de rivais que se apaixonaram — e de uma confiança abalada por uma sabotagem.',
    age: '21 anos', nationality: 'Brasileira', birthplace: 'Salvador, Bahia', birthday: '27 de setembro de 1987',
    relationship: 'Chase e Madison passaram de rivais a um relacionamento amoroso. Mais tarde, uma briga culminou em Chase sabotando o Jeep dela. Madison descobriu o que aconteceu pelas câmeras da empresa, e a confiança entre os dois foi rompida; a carreira de Chase na Trench também chegou ao fim.',
    image: '/templates/madison.png', accent: '#c05782', tag: 'RIVALIDADE / RUPTURA',
  },
]

export default function ImportantPeople() {
  return (
    <div className="people-grid">
      {people.map((person) => (
        <Expandable key={person.number} className="person-expandable" expandDirection="vertical" expandBehavior="replace" transitionDuration={0.42}>
          {({ isExpanded }) => (
            <ExpandableTrigger className="person-trigger" aria-label={`${isExpanded ? 'Recolher' : 'Expandir'} perfil de ${person.name}`} aria-expanded={isExpanded}>
              <ExpandableCard className="person-card" style={{ '--person-accent': person.accent } as React.CSSProperties} collapsedSize={{ width: 320, height: 300 }} expandedSize={{ width: 320 }} hoverToExpand={false}>
                <ExpandableCardHeader className="person-card-header">
                  <div className="person-art"><img src={person.image} alt={`Template visual de ${person.name}`} /><span className="person-art-shade" /></div>
                  <div className="person-topline"><span>CONTATO / {person.number}</span><span style={{ color: person.accent }}>{person.tag}</span></div>
                  <div className="person-title-row"><div><h3>{person.name}</h3><span className="person-nickname">{person.nickname}</span></div><span className="person-toggle" aria-hidden="true">{isExpanded ? <X size={17} /> : <ArrowDownRight size={17} />}</span></div>
                  <span className="person-role">{person.role}</span>
                </ExpandableCardHeader>
                <ExpandableCardContent className="person-card-content">
                  <p className="person-summary">{person.summary}</p>
                  <ExpandableContent preset="blur-sm" className="person-expanded-content">
                    <div className="person-detail-image"><img src={person.image} alt={`Colagem de referências de ${person.name}`} /><span><MapPin size={12} /> ARQUIVO VISUAL / {person.number}</span></div>
                    <div className="person-detail-copy">
                      <span className="person-detail-label">RELAÇÃO COM CHASE</span><p>{person.relationship}</p>
                      <div className="person-facts"><div><span>IDADE</span><strong>{person.age}</strong></div><div><span>NACIONALIDADE</span><strong>{person.nationality}</strong></div><div><span>LOCAL DE NASCIMENTO</span><strong>{person.birthplace}</strong></div><div><span>NASCIMENTO</span><strong>{person.birthday}</strong></div></div>
                    </div>
                  </ExpandableContent>
                </ExpandableCardContent>
                <ExpandableCardFooter className="person-card-footer"><span>{isExpanded ? 'FECHAR PERFIL' : 'ABRIR PERFIL'}</span><span>DOSSIÊ / CH-P</span></ExpandableCardFooter>
              </ExpandableCard>
            </ExpandableTrigger>
          )}
        </Expandable>
      ))}
    </div>
  )
}
